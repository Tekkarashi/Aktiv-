import { gists } from "@/lib/gist";

/**
 * Live headlines for a market's gist. Reads Google News' public RSS search for the market's topic,
 * keeps the three freshest stories from the last three weeks, and caches the result for 15 minutes,
 * so a busy market page never hammers the source. Only the headline, outlet and time are used: no links,
 * because the gist exists to keep people on Aktiv!, not to send them elsewhere.
 */
export type Headline = { title: string; source: string; at: string };

const decode = (s: string) =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'");

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const g = gists[id];
  if (!g) return Response.json({ headlines: [] }, { status: 404 });
  if (!g.news) return Response.json({ headlines: [] });
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(g.news + " when:21d")}&hl=en-NG&gl=NG&ceid=NG:en`;
  try {
    const res = await fetch(url, { next: { revalidate: 900 }, headers: { "user-agent": "Mozilla/5.0 (Aktiv demo)" } });
    if (!res.ok) throw new Error(String(res.status));
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, it]) => {
      const title = decode(it.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
      const source = decode(it.match(/<source[^>]*>([\s\S]*?)<\/source>/)?.[1] ?? "");
      const at = it.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] ?? "";
      // Google appends " - Outlet" to every title; the outlet is shown on its own.
      const clean = source && title.endsWith(` - ${source}`) ? title.slice(0, -(source.length + 3)) : title;
      // The page never shows a long dash, even inside someone else's headline.
      return { title: clean.replace(/\s*[\u2013\u2014]\s*/g, " - ").trim(), source, at: new Date(at).toISOString() } satisfies Headline;
    });
    const seen = new Set<string>();
    const headlines = items
      // English-language outlets only, so every headline reads in the same language as the page
      .filter((h) => h.title && !Number.isNaN(Date.parse(h.at)) && /^[\x20-\x7E\u2018\u2019\u2013]+$/.test(h.source))
      .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
      .filter((h) => (seen.has(h.title) ? false : (seen.add(h.title), true)))
      .slice(0, 3);
    return Response.json({ headlines }, { headers: { "cache-control": "public, s-maxage=900, stale-while-revalidate=3600" } });
  } catch {
    return Response.json({ headlines: [] });
  }
}
