// The line each question draws, and where things stand against it right now.
// Polymarket, Kalshi and Signal show only what the crowd thinks. Aktiv! also shows where reality is.
// Demo data, like everything else here.

export type Line =
  | {
      kind: "threshold";
      label: string;              // what "now" is
      now: number;
      line: number;
      wins: "above" | "below";    // which side of the line is YES
      lo: number; hi: number;     // ends of the track
      prefix?: string; suffix?: string; dp?: number;
    }
  | { kind: "count"; have: number; need: number; noun: string }
  | { kind: "hour"; open: number; now: number }
  | { kind: "match"; home: string; away: string; kickoff: string; note: string }
  | { kind: "field"; n: number; noun: string; note: string }
  | { kind: "season"; text: string; note: string }
  // An event with no number to track (round 6): where things stand in words, and what makes it Yes.
  | { kind: "event"; label: string; text: string; rule: string; foot: string };

export const lines: Record<string, Line> = {
  "naira-1450": { kind: "threshold", label: "Official rate now", now: 1462, line: 1450, wins: "below", lo: 1410, hi: 1500, prefix: "₦", suffix: "/$" },
  "petrol-1100": { kind: "threshold", label: "Lagos pump price", now: 1045, line: 1100, wins: "above", lo: 1000, hi: 1150, prefix: "₦", suffix: "/L" },
  "inflation-15": { kind: "threshold", label: "Last reported", now: 18.2, line: 15, wins: "below", lo: 12, hi: 21, suffix: "%", dp: 1 },
  "btc-120k": { kind: "threshold", label: "Bitcoin now", now: 112905, line: 120000, wins: "above", lo: 100000, hi: 125000, prefix: "$" },
  "fintech-100m": { kind: "threshold", label: "Biggest round this year", now: 62, line: 100, wins: "above", lo: 0, hi: 125, prefix: "$", suffix: "M" },
  "detty-december": { kind: "count", have: 2, need: 3, noun: "stadium shows sold out" },
  "btc-6pm": { kind: "hour", open: 112800, now: 112905 },
  "arsenal-mufc": { kind: "match", home: "Arsenal", away: "Man Utd", kickoff: "Sat, 6:30 PM", note: "A draw is No" },
  "grammy-ng": { kind: "field", n: 4, noun: "Nigerian acts nominated", note: "Any one win is Yes" },
  "naira-dec12": { kind: "threshold", label: "CBN close, 12 Dec", now: 1471.3, line: 1480, wins: "below", lo: 1440, hi: 1510, prefix: "₦", suffix: "/$" },
  "nye-rain": { kind: "season", text: "Dry season", note: "Any rain at Ikeja is Yes" },
  // round 6
  "eth-5k": { kind: "threshold", label: "ETH now", now: 3950, line: 5000, wins: "above", lo: 3500, hi: 5300, prefix: "$" },
  "usdt-1500": { kind: "threshold", label: "P2P rate now", now: 1468, line: 1500, wins: "above", lo: 1420, hi: 1530, prefix: "₦" },
  "nollywood-1bn": { kind: "threshold", label: "Top film so far", now: 640, line: 1000, wins: "above", lo: 0, hi: 1200, prefix: "₦", suffix: "M" },
  "dangote-900": { kind: "threshold", label: "Lagos pump price", now: 1045, line: 900, wins: "below", lo: 850, hi: 1100, prefix: "₦", suffix: "/L" },
  "gdp-q4": { kind: "threshold", label: "Last quarter", now: 3.9, line: 4, wins: "above", lo: 3, hi: 5, suffix: "%", dp: 1 },
  "grid-jan": { kind: "event", label: "Grid now", text: "Holding", rule: "Yes if it collapses", foot: "TCN confirms every collapse" },
  "osimhen-goal": { kind: "event", label: "Form", text: "3 goals in 5", rule: "Yes if he scores", foot: "Settles at the final whistle" },
  "mtn-data": { kind: "event", label: "Data prices", text: "Unchanged", rule: "Yes if any bundle rises", foot: "Checked on MTN's tariff page" },
  "third-mainland": { kind: "event", label: "Bridge now", text: "Open both ways", rule: "Yes if fully closed", foot: "Both directions, any day in January" },
  "blue-line-nye": { kind: "event", label: "Service", text: "Normal hours", rule: "Yes if a train leaves after 10 PM", foot: "LAMATA confirms the timetable" },
  "davido-wizkid": { kind: "event", label: "Now", text: "Nothing announced", rule: "Yes if they release one", foot: "Both names on the credits" },
  "starlink-price": { kind: "event", label: "Kit price", text: "Unchanged", rule: "Yes if it's cut", foot: "Promo codes don't count" },
  "flutterwave-ipo": { kind: "event", label: "Now", text: "No date set", rule: "Yes if a date is named", foot: "Any stock exchange counts" },
};

export const fmt = (l: { prefix?: string; suffix?: string; dp?: number }, v: number) =>
  `${l.prefix ?? ""}${v.toLocaleString("en-NG", { minimumFractionDigits: l.dp ?? 0, maximumFractionDigits: l.dp ?? 0 })}${l.suffix ?? ""}`;

/** How far "now" is from the line, said plainly. */
export function gap(l: Extract<Line, { kind: "threshold" }>) {
  const d = Math.abs(l.now - l.line);
  const onYes = l.wins === "above" ? l.now > l.line : l.now < l.line;
  const amount = fmt({ ...l, suffix: l.suffix === "%" ? " points" : l.suffix?.startsWith("/") ? "" : l.suffix }, d);
  return { onYes, amount, text: onYes ? `${amount} past the line` : `${amount} to go` };
}
