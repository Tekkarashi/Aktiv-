// Takes: what people think about a market, and why (round 6).
// Kalshi and Polymarket bolt a comment feed under every market, and it fills with hype, support
// questions and scam links. Takes keep the social part and close those holes:
//   - A take asks for a reason ("What's your call, and why?"), capped at 280 characters.
//   - No links, ever. The composer refuses them, so there is nothing to "beware of".
//   - Holder badges come from real positions on this market and are neutral, like Yes and No.
//   - A track record shows once someone has five settled calls, so you know whose read to weigh.
//   - The best case for each side is pinned side by side with equal weight, so the loudest side
//     doesn't win by likes alone.
import type { Side } from "./markets";

export type Take = {
  id: string;
  marketId: string;                          // the market (not an outcome key)
  holds?: { side: Side; outcome?: string };  // from the poster's position, when they have one
  text: string;
  by: string;
  at: number;                                // when it was posted (ms)
  likes: number;
  mine?: boolean;
};

export const TAKE_MAX = 280;
export const RECORD_FROM = 5;                // a track record shows from five settled calls

/** Settled calls per person: right, out of. Demo data. */
export const records: Record<string, [number, number]> = {
  "Tolu Adeyemi": [14, 20], "Chiamaka O.": [9, 12], "Ibrahim Musa": [22, 31], "Kemi Bello": [6, 11],
  "Emeka N.": [18, 25], "Zainab Y.": [11, 15], "Seun Ojo": [7, 13], "Halima G.": [5, 7],
  "Uche Okafor": [13, 22], "Bisi A.": [8, 10], "Femi Lawal": [16, 29], "Ngozi E.": [10, 14],
};

/** Links and handles are refused: no scam links, no "DM me", nothing that leads off the platform. */
const LINKISH = /(https?:\/\/|www\.|\b[a-z0-9-]{2,}\.(com|ng|io|co|net|org|xyz|app|me|ly|gg|link|to|bio)\b|t\.me\/|wa\.me\/|(^|\s)@[a-z0-9_]{3,})/i;
export const hasLink = (text: string) => LINKISH.test(text);

type Seed = [by: string, holds: Side | `${Side}:${string}` | null, text: string, likes: number, minsAgo: number];

const S: Record<string, Seed[]> = {
  "naira-1450": [
    ["Ibrahim Musa", "yes", "CBN has sold dollars three weeks running. They want a strong close to the year.", 41, 38],
    ["Kemi Bello", "no", "₦12 in two weeks, with school fees due in January? I'll take No at this price.", 36, 95],
    ["Seun Ojo", null, "Who dey watch the parallel market? E dey move first before the official rate.", 12, 220],
  ],
  "arsenal-mufc": [
    ["Emeka N.", "yes", "United have conceded first in most away games this season. Arsenal at home is the call.", 58, 12],
    ["Femi Lawal", "no", "A draw is No. Big games end level more often than people remember.", 47, 64],
    ["Bisi A.", "yes", "Emirates go loud well well. I don hold Yes since Monday.", 19, 300],
  ],
  "btc-6pm": [
    ["Zainab Y.", "yes", "It has opened above the line every hour since noon. Riding the momentum.", 22, 6],
    ["Uche Okafor", "no", "Hourly markets are close to a coin toss. Holding a small No.", 17, 21],
    ["Tolu Adeyemi", null, "Watching the US open at 3:30 PM. That's where this hour gets decided.", 9, 44],
  ],
  "btc-120k": [
    ["Ibrahim Musa", "yes", "Fund money is coming back in. $7k in two weeks is a normal December move.", 33, 80],
    ["Halima G.", "no", "Every time it gets near $115k, it gets sold. I need to see that break first.", 38, 150],
    ["Chiamaka O.", null, "Make una no forget say holiday volume dey low. Thin market, big swings.", 14, 410],
  ],
  "detty-december": [
    ["Bisi A.", "yes", "Two are already sold out, and the third headliner has the biggest fanbase of the three.", 44, 55],
    ["Seun Ojo", "no", "The third show is midweek. Midweek shows rarely sell out in Lagos.", 31, 130],
    ["Ngozi E.", "yes", "Tickets don finish for my side. Na resale I dey see now.", 26, 260],
  ],
  "petrol-1100": [
    ["Femi Lawal", "no", "Local refining keeps pulling pump prices down. Above ₦1,100 needs a shock.", 29, 70],
    ["Uche Okafor", "yes", "December demand plus a weak naira. ₦55 is not much ground.", 21, 190],
    ["Kemi Bello", null, "The rule uses the NBS Lagos average, not one station. Good, that settles the Lekki vs Ikorodu argument.", 15, 480],
  ],
  "grammy-ng": [
    ["Chiamaka O.", "yes", "Four nominees, and only one has to win. That's why I'm on Yes.", 37, 240],
    ["Emeka N.", "no", "These categories usually go to whoever had the biggest year in the US.", 30, 600],
    ["Zainab Y.", "yes", "Naija don win this kind category before. Make una no sleep.", 18, 900],
  ],
  "inflation-15": [
    ["Halima G.", "no", "18.2 to under 15 in one release is a big ask, even with the base effect.", 27, 140],
    ["Ibrahim Musa", "yes", "The new index has surprised on the low side twice. Holding a small Yes.", 24, 320],
    ["Tolu Adeyemi", null, "If NBS publishes late, the rule waits for it. Worth reading before you buy.", 11, 700],
  ],
  "fintech-100m": [
    ["Seun Ojo", "yes", "Two companies are said to be in late talks. One close is enough.", 25, 200],
    ["Bisi A.", "no", "Funding is still tight. $100m rounds have been rare for a while.", 28, 420],
    ["Uche Okafor", null, "Na January announcement e go be, no be December. Timing matters here.", 10, 760],
  ],
  "nye-rain": [
    ["Ngozi E.", "no", "Harmattan haze all week. I don't see rain.", 34, 90],
    ["Femi Lawal", "yes", "A small Yes for fun. 0.1 mm is almost nothing.", 22, 240],
    ["Kemi Bello", "yes", "Lagos weather no dey hear word. I don see December rain before.", 16, 520],
  ],
  "election-2027": [
    ["Ibrahim Musa", "yes:apc", "Incumbency counts for a lot here. APC leading makes sense to me, for now.", 63, 14],
    ["Chiamaka O.", "yes:adc", "If the coalition holds together through the primaries, ADC is cheap at 30.", 59, 41],
    ["Uche Okafor", null, "Too early to be sure of anything. Plenty of defections still to come before primaries.", 27, 120],
  ],
  "grid-jan": [
    ["Femi Lawal", "yes", "Gas supply wobbles every January. I'm on Yes.", 32, 25],
    ["Zainab Y.", "no", "TCN says reserves are better now, and a full month without a collapse has happened before.", 29, 110],
    ["Seun Ojo", "yes", "Even without collapse, light no dey my area. Yes for me.", 21, 240],
  ],
  "cbn-mpc": [
    ["Halima G.", "yes:hold", "They won't cut while the naira is still settling. Hold.", 36, 30],
    ["Emeka N.", "yes:cut-small", "Inflation has fallen for months. A small cut is on the table.", 33, 75],
    ["Tolu Adeyemi", null, "Watch the January inflation number. That decides this one.", 15, 200],
  ],
  "naira-jan29": [
    ["Ibrahim Musa", "yes:1450", "₦1,450 to ₦1,499 is where it has lived all quarter.", 28, 60],
    ["Kemi Bello", "yes:1500", "School fees in January push it past ₦1,500. Holding that bracket.", 24, 140],
    ["Ngozi E.", null, "Range markets sweet pass. You fit pick exactly wetin you think.", 13, 330],
  ],
  "album-2027": [
    ["Bisi A.", "yes:wizkid", "He has teased new music all December. January drop.", 45, 90],
    ["Zainab Y.", "yes:asake", "Asake drops fast and often. 17% is too low for him.", 39, 210],
    ["Chiamaka O.", null, "Burna go wait for summer, I sure. Big albums like warm weather.", 20, 480],
  ],
  "afcon-2027": [
    ["Emeka N.", "yes:ng", "Super Eagles at 17 is value. We always turn up at AFCON.", 71, 240],
    ["Halima G.", "yes:ma", "Morocco have the deepest squad in Africa. Clear favourites.", 52, 600],
    ["Femi Lawal", null, "June heat in East Africa. Fitness decides this one.", 18, 1400],
  ],
  "epl-2027": [
    ["Uche Okafor", "yes:ars", "The best defence in the league usually wins it.", 48, 300],
    ["Ngozi E.", "yes:mci", "Never write City off in the spring.", 44, 720],
    ["Seun Ojo", null, "Liverpool na dark horse. Mark my word.", 23, 1500],
  ],
  "lagos-heat": [
    ["Tolu Adeyemi", "yes:33", "33 to 34°C every day this week. Same again.", 17, 180],
    ["Kemi Bello", "yes:35", "Clear harmattan afternoons can hit 35. Small bet.", 12, 400],
    ["Zainab Y.", null, "It's read at Ikeja, not the Island. Ikeja runs hotter.", 9, 900],
  ],
  "osimhen-goal": [
    ["Emeka N.", "yes", "He takes the penalties, and Galatasaray win plenty of them.", 40, 150],
    ["Bisi A.", "no", "He played 90 minutes midweek. He could be rested, and that's a No.", 33, 300],
    ["Femi Lawal", "yes", "Osimhen no dey miss for home. Easy Yes.", 19, 620],
  ],
  "mtn-data": [
    ["Uche Okafor", "yes", "Diesel is up again. They'll ask for an increase.", 26, 260],
    ["Halima G.", "no", "The regulator wants approval first. That takes longer than March.", 30, 500],
    ["Ngozi E.", null, "If dem increase again, I go port my line. Simple.", 22, 1000],
  ],
  "eth-5k": [
    ["Ibrahim Musa", "no", "A new all-time high in six weeks? I'm on No.", 31, 330],
    ["Seun Ojo", "yes", "ETH runs harder than Bitcoin when the market turns. Small Yes.", 24, 700],
    ["Tolu Adeyemi", null, "Watch ETH against BTC. That tells you which one is leading.", 12, 1300],
  ],
  "usdt-1500": [
    ["Chiamaka O.", "yes", "P2P sits ₦30 above official on busy days. It only needs one busy day.", 27, 210],
    ["Kemi Bello", "no", "January is quiet after the holidays. No.", 22, 460],
    ["Femi Lawal", null, "The rule averages the three biggest order books. Fairer than one platform.", 10, 950],
  ],
  "third-mainland": [
    ["Zainab Y.", "no", "They always do it weekend by weekend. A full closure is rare.", 35, 170],
    ["Emeka N.", "yes", "The inspection found joints that need work. Small Yes.", 18, 380],
    ["Bisi A.", null, "If dem close am finish, Island go stand still.", 25, 800],
  ],
  "blue-line-nye": [
    ["Ngozi E.", "yes", "They ran late for the Christmas concerts. New Year's Eve makes sense.", 20, 110],
    ["Uche Okafor", "no", "Nothing announced with two weeks to go. No.", 23, 280],
    ["Seun Ojo", null, "If dem run am, I go take train go Island. No traffic.", 14, 600],
  ],
  "davido-wizkid": [
    ["Halima G.", "no", "Fans have said \"this year\" for five years running.", 54, 330],
    ["Tolu Adeyemi", "yes", "They were seen together twice this month. Small Yes.", 41, 700],
    ["Chiamaka O.", "yes", "If dem drop am, internet go scatter.", 36, 1200],
  ],
  "nollywood-1bn": [
    ["Femi Lawal", "yes", "₦640m by mid-December. The January holidays carry it past ₦1bn.", 29, 230],
    ["Kemi Bello", "no", "Takings drop fast after week three. The last ₦360m is the hard part.", 26, 520],
    ["Ibrahim Musa", null, "Only Nigerian cinemas count, per the rule. Diaspora screenings don't.", 11, 1100],
  ],
  "dangote-900": [
    ["Uche Okafor", "no", "₦145 in six weeks is too much. No.", 30, 400],
    ["Zainab Y.", "yes", "A price war is possible. A tiny Yes at 9.", 15, 800],
    ["Emeka N.", null, "Make petrol reach ₦900 first, then we go talk.", 21, 1600],
  ],
  "gdp-q4": [
    ["Halima G.", "yes", "Oil output was up last quarter. Above 4%.", 19, 600],
    ["Ngozi E.", "no", "Households aren't spending. 3.9% again.", 17, 1100],
    ["Seun Ojo", null, "Only the first estimate counts. Good, the revisions confuse everyone.", 8, 1900],
  ],
  "starlink-price": [
    ["Bisi A.", "yes", "They cut kit prices in Kenya. Nigeria could be next.", 24, 900],
    ["Femi Lawal", "no", "The last change here was up, not down.", 22, 1500],
    ["Tolu Adeyemi", null, "Promo codes don't count. Good rule, or this would settle on a coupon.", 9, 2400],
  ],
  "flutterwave-ipo": [
    ["Chiamaka O.", "no", "No filing yet. July is too soon.", 26, 1000],
    ["Ibrahim Musa", "yes", "They've said they're preparing. A date could come any week.", 20, 1800],
    ["Uche Okafor", null, "Any stock exchange counts, which makes Yes a little easier.", 8, 2600],
  ],
};

/** The seed takes for one market, timed back from `now`. */
export function seedTakes(marketId: string, now: number): Take[] {
  return (S[marketId] ?? []).map(([by, holds, text, likes, mins], i) => {
    const [side, outcome] = holds ? (holds.split(":") as [Side, string?]) : [];
    return {
      id: `${marketId}-s${i}`, marketId, by, text, likes, at: now - mins * 60_000,
      ...(side ? { holds: { side, ...(outcome ? { outcome } : {}) } } : {}),
    };
  });
}

export const seededMarkets = () => Object.keys(S);

/** How many seed takes each market has, for the count on its card. */
export const TAKE_COUNTS: Record<string, number> = Object.fromEntries(Object.entries(S).map(([k, v]) => [k, v.length]));
