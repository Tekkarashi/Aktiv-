"use client";

import { liveTimer } from "./live";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { markets, quote, bid, settled, openingPrices, resolveKey, legKey, type Side } from "./markets";
import type { Take } from "./takes";

/** `marketId` is a price key: the market id, or "market~outcome" for one answer of a bigger market. */
export type Position = { id: string; marketId: string; side: Side; shares: number; avg: number; at: number };
export type User = { name: string; via: "busha" | "email" };

type Store = {
  prices: Record<string, number>;           // live YES mid per price key (market, or market~outcome)
  deltas: Record<string, number>;           // last move, for the little chip
  wallet: number;
  positions: Position[];
  settledClaimed: boolean;
  user: User | null;
  unseen: string[];                         // positions bought since you last opened Portfolio
  markSeen: () => void;
  takes: Take[];                            // takes you posted (seed takes live in lib/takes.ts)
  liked: string[];                          // take ids you liked
  post: (t: Omit<Take, "id" | "at" | "likes" | "by" | "mine">) => Take | null;
  like: (id: string) => void;
  signIn: (u: User) => void;
  signOut: () => void;
  buy: (marketId: string, side: Side, amount: number) => Position | null;
  sell: (positionId: string) => number;
  claim: () => number;
  reset: () => void;
};

const Ctx = createContext<Store | null>(null);

// The demo remembers your calls across reloads, on this device only.
const KEY = "aktiv-demo-v2";
const START_WALLET = 24_600;

const seedPositions: Position[] = [
  { id: "p1", marketId: "arsenal-mufc", side: "yes", shares: 60, avg: 51.4, at: 1 },
  { id: "p2", marketId: "btc-120k", side: "no", shares: 40, avg: 63.5, at: 2 },
];

export function AktivProvider({ children }: { children: React.ReactNode }) {
  const [prices, setPrices] = useState<Record<string, number>>(openingPrices);
  const [takes, setTakes] = useState<Take[]>([]);
  const [liked, setLiked] = useState<string[]>([]);
  const [deltas, setDeltas] = useState<Record<string, number>>({});
  const [wallet, setWallet] = useState(START_WALLET);
  const [positions, setPositions] = useState<Position[]>(seedPositions);
  const [settledClaimed, setClaimed] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [unseen, setUnseen] = useState<string[]>([]);
  const pricesRef = useRef(prices);
  pricesRef.current = prices;
  const loaded = useRef(false);

  // Load after hydration (the server render always shows the starting demo), then save on every change.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (typeof s.wallet === "number") setWallet(s.wallet);
        if (Array.isArray(s.positions)) setPositions(s.positions);
        if (typeof s.settledClaimed === "boolean") setClaimed(s.settledClaimed);
        if (s.user && typeof s.user.name === "string") setUser(s.user);
        if (Array.isArray(s.unseen)) setUnseen(s.unseen.filter((x: unknown) => typeof x === "string"));
        if (Array.isArray(s.takes)) setTakes(s.takes.filter((x: Take) => x && typeof x.text === "string" && resolveKey(x.marketId)));
        if (Array.isArray(s.liked)) setLiked(s.liked.filter((x: unknown) => typeof x === "string"));
      }
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(KEY, JSON.stringify({ wallet, positions, settledClaimed, user, unseen, takes, liked })); } catch {}
  }, [wallet, positions, settledClaimed, user, unseen, takes, liked]);

  // Live market: a few markets move every couple of seconds; the hourly one moves more.
  useEffect(() => liveTimer(() => {
      const next = { ...pricesRef.current };
      const d: Record<string, number> = {};
      for (const m of markets) {
        if (m.outcomes) {
          // A bigger market moves by handing a point from one answer to another, so its chances keep adding up to 100.
          if (Math.random() > 0.22) continue;
          const os = m.outcomes;
          const a = os[Math.floor(Math.random() * os.length)], b = os[Math.floor(Math.random() * os.length)];
          const ka = legKey(m.id, a.id), kb = legKey(m.id, b.id);
          if (ka === kb || next[kb] <= 2 || next[ka] >= 97) continue;
          // drift back toward the opening prices so the demo never wanders off
          const [up, down] = next[ka] - a.yes > 5 || b.yes - next[kb] > 5 ? [kb, ka] : [ka, kb];
          next[up] += 1; next[down] -= 1; d[up] = 1; d[down] = -1;
          continue;
        }
        const chance = m.live ? 0.7 : 0.18;
        if (Math.random() > chance) continue;
        const step = (Math.random() < 0.5 ? -1 : 1) * (m.live && Math.random() < 0.4 ? 2 : 1);
        const v = Math.max(2, Math.min(98, next[m.id] + step));
        // drift back toward the opening price so the demo never wanders off
        const pulled = Math.abs(v - m.yes) > 6 ? next[m.id] - Math.sign(next[m.id] - m.yes) : v;
        d[m.id] = pulled - next[m.id];
        next[m.id] = pulled;
      }
      setPrices(next);
      setDeltas(d);
    }, 2400), []);

  const buy = useCallback((marketId: string, side: Side, amount: number) => {
    const m = resolveKey(marketId)?.m;
    if (!m) return null;
    const q = quote(m, pricesRef.current[marketId], side, amount);
    if (!q.shares || q.cost > wallet) return null;
    const p: Position = { id: `p${Date.now()}`, marketId, side, shares: q.shares, avg: q.avg, at: Date.now() };
    setWallet((w) => Math.round((w - q.cost) * 100) / 100);
    setPositions((ps) => [p, ...ps]);
    setUnseen((u) => [p.id, ...u]);
    // your own order moves the price: that's the impact the ticket warned about
    const moved = side === "yes" ? q.end - 1 : 100 - (q.end - 1);
    setPrices((pr) => ({ ...pr, [marketId]: Math.max(2, Math.min(98, Math.round(moved))) }));
    setDeltas({ [marketId]: Math.round(moved) - pricesRef.current[marketId] });
    return p;
  }, [wallet]);

  const sell = useCallback((positionId: string) => {
    const p = positions.find((x) => x.id === positionId);
    if (!p) return 0;
    const value = p.shares * bid(pricesRef.current[p.marketId], p.side);
    setWallet((w) => Math.round((w + value) * 100) / 100);
    setPositions((ps) => ps.filter((x) => x.id !== positionId));
    setUnseen((u) => u.filter((x) => x !== positionId));
    return value;
  }, [positions]);

  const claim = useCallback(() => {
    if (settledClaimed) return 0;
    const value = settled.position.shares * 100;
    setWallet((w) => w + value);
    setClaimed(true);
    return value;
  }, [settledClaimed]);

  const reset = useCallback(() => {
    setWallet(START_WALLET);
    setPositions(seedPositions);
    setClaimed(false);
    setUser(null);
    setUnseen([]);
    setTakes([]);
    setLiked([]);
  }, []);
  const post = useCallback((t: Omit<Take, "id" | "at" | "likes" | "by" | "mine">) => {
    if (!user) return null;
    const take: Take = { ...t, id: `t${Date.now()}`, at: Date.now(), likes: 0, by: user.name, mine: true };
    setTakes((ts) => [take, ...ts]);
    return take;
  }, [user]);
  const like = useCallback((id: string) => setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id])), []);
  const markSeen = useCallback(() => setUnseen((u) => (u.length ? [] : u)), []);
  const signIn = useCallback((u: User) => setUser(u), []);
  const signOut = useCallback(() => setUser(null), []);

  const value = useMemo(
    () => ({ prices, deltas, wallet, positions, settledClaimed, user, unseen, markSeen, takes, liked, post, like, signIn, signOut, buy, sell, claim, reset }),
    [prices, deltas, wallet, positions, settledClaimed, user, unseen, markSeen, takes, liked, post, like, signIn, signOut, buy, sell, claim, reset],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAktiv() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAktiv must be used inside <AktivProvider>");
  return v;
}
