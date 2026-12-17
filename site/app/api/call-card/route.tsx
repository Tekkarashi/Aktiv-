import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getMarket, leaderOf } from "@/lib/markets";
import { tokens } from "@/lib/tokens";
import { pcmQuestions } from "@/lib/pcm-content";

/**
 * Share your call: a 1080 × 1350 card (WhatsApp status, Instagram, X) for one market.
 * /api/call-card?m=arsenal-mufc&side=yes&p=58   → "I called Yes at 58%"
 * /api/call-card?m=arsenal-mufc                 → "What's your call?" (also the market's link preview)
 * Both sides render in the same neutral pill: sharing a call should never look like an ad for a side.
 */

const W = 1080, H = 1350;
const root = process.cwd();
const fonts = Promise.all([
  readFile(join(root, "assets/fonts/TikTokSans-500.ttf")),
  readFile(join(root, "assets/fonts/TikTokSans-C700.ttf")),
  readFile(join(root, "assets/fonts/TikTokSans-C800.ttf")),
]);

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const m = getMarket(q.get("m") ?? "") ?? getMarket("naira-1450")!;
  const side = q.get("side") === "yes" ? "Yes" : q.get("side") === "no" ? "No" : null;
  const lang = q.get("lang") === "pcm" ? "pcm" : "en";
  const pRaw = Number(q.get("p"));
  const yesChance = Number.isFinite(pRaw) && pRaw > 0 && pRaw < 100 ? Math.round(pRaw) : m.yes;
  const chance = side === "No" ? 100 - yesChance : yesChance;
  // A bigger market (round 6): the call is on one answer, so the card names it.
  const o = m.outcomes?.find((x) => x.id === q.get("o")) ?? (m.outcomes && !side ? leaderOf(m) : undefined);

  const [regular, bold, black] = await fonts;
  const photo = await readFile(join(root, "public/img/m", `${m.id}.jpg`)).catch(() => null);
  const src = photo ? `data:image/jpeg;base64,${photo.toString("base64")}` : null;
  const t = tokens.color;
  const text = lang === "pcm" ? pcmQuestions[m.id] ?? m.question : m.question;

  const kicker = side ? (lang === "pcm" ? "I don call am" : "I called it") : (lang === "pcm" ? "Wetin you think?" : "What's your call?");
  const chanceLine = o
    ? side
      ? (lang === "pcm" ? `${side} on ${o.label}, ${chance}% chance` : `${side} on ${o.label}, at a ${chance}% chance`)
      : (lang === "pcm" ? `${o.label} dey lead with ${o.yes}%` : `${o.label} leads at ${o.yes}%`)
    : side
      ? (lang === "pcm" ? `${side} for ${chance}% chance` : `${side}, at a ${chance}% chance`)
      : (lang === "pcm" ? `${yesChance}% chance say na Yes` : `${yesChance}% chance of yes`);
  const big = o && !side ? o.yes : chance;

  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", flexDirection: "column", background: t.night, color: t.chalk, fontFamily: "TikTok Sans" }}>
        {/* the story's photo, graded, fading into the board */}
        <div style={{ position: "relative", display: "flex", width: W, height: 720 }}>
          {src && <img src={src} width={W} height={720} style={{ objectFit: "cover", width: W, height: 720 }} />}
          <div style={{ position: "absolute", top: 0, left: 0, width: W, height: 720, display: "flex", backgroundImage: `linear-gradient(180deg, rgba(10,10,9,.6) 0%, rgba(10,10,9,0) 28%, rgba(10,10,9,.55) 62%, ${t.night} 100%)` }} />
          <div style={{ position: "absolute", top: 56, left: 64, display: "flex", fontSize: 64, fontWeight: 800, letterSpacing: -2 }}>
            Aktiv<span style={{ color: t.danfo }}>!</span>
          </div>
          <div style={{ position: "absolute", top: 68, right: 64, display: "flex", padding: "12px 24px", borderRadius: 999, background: "rgba(10,10,9,.6)", border: "1px solid rgba(255,255,255,.14)", fontSize: 28, fontWeight: 500 }}>
            {m.category}, closes {m.closesShort}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", padding: "0 64px", marginTop: -170, flex: 1 }}>
          <div style={{ display: "flex", alignSelf: "flex-start", padding: "8px 18px", borderRadius: 999, background: t.danfo, color: t.ink, fontSize: 28, fontWeight: 700 }}>{kicker}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 64, fontWeight: 700, lineHeight: 1.06, letterSpacing: -1.5 }}>{text}</div>

          <div style={{ display: "flex", alignItems: "flex-end", marginTop: 44, gap: 28 }}>
            {side && (
              <div style={{ display: "flex", padding: "18px 40px", borderRadius: 28, background: t.chalk, color: t.night, fontSize: o ? 52 : 64, fontWeight: 800 }}>{o ? `${side}, ${o.label}` : side}</div>
            )}
            <div style={{ display: "flex", alignItems: "flex-start", fontSize: side ? 150 : 220, fontWeight: 800, lineHeight: 0.86, letterSpacing: -6 }}>
              {big}<span style={{ fontSize: side ? 64 : 90, marginTop: 8 }}>%</span>
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 32, fontWeight: 500, color: "rgba(244,242,234,.75)" }}>{chanceLine}</div>

          <div style={{ display: "flex", marginTop: "auto", marginBottom: 56, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", padding: "18px 30px", borderRadius: 22, background: t.danfo, color: t.ink, fontSize: 32, fontWeight: 700 }}>
              {lang === "pcm" ? "Call your own on Aktiv!" : "Make your call on Aktiv!"}
            </div>
            <div style={{ display: "flex", fontSize: 24, color: "rgba(244,242,234,.5)" }}>Demo. No real money.</div>
          </div>
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: "TikTok Sans", data: regular, weight: 500, style: "normal" },
        { name: "TikTok Sans", data: bold, weight: 700, style: "normal" },
        { name: "TikTok Sans", data: black, weight: 800, style: "normal" },
      ],
      headers: { "cache-control": "public, max-age=3600, s-maxage=86400" },
    },
  );
}
