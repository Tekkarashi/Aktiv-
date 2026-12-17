import { notFound } from "next/navigation";
import { getMarket, markets } from "@/lib/markets";
import { MarketView } from "./MarketView";

export function generateStaticParams() {
  return markets.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = getMarket(id);
  if (!m) return { title: "Aktiv!" };
  // The link preview is the market's own share card, so a pasted link unfurls as the question and its chance.
  const card = { url: `/api/call-card?m=${m.id}`, width: 1080, height: 1350, alt: m.question };
  return {
    title: `${m.question} · Aktiv!`,
    description: `${m.yes}% chance of yes. Make your call on Aktiv! (design prototype, demo data).`,
    openGraph: { title: m.question, description: "Make your call on Aktiv!", images: [card] },
    twitter: { card: "summary_large_image", title: m.question, images: [card.url] },
  };
}

export default async function MarketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = getMarket(id);
  if (!m) notFound();
  return (
    <MarketView id={m.id} />
  );
}
