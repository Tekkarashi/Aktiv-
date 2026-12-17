// Demo data. Every market, price and figure here is made up for the prototype.

export type Category = "Football" | "Politics" | "Economy" | "Crypto" | "Culture" | "Lagos" | "Tech";

/**
 * A market with more than two answers (round 6, the Kalshi / Polymarket model): every outcome is its
 * own Yes/No share that pays ₦100 if that outcome happens. The outcomes' chances add up to 100.
 */
export type OutcomeMark =
  | { kind: "kit"; abbr: string; bg: string; fg: string; ring: string }
  | { kind: "flag"; c: "ng" | "ma" | "sn" | "eg" | "ci" }
  | { kind: "initials"; text: string };
export type Outcome = { id: string; label: string; yes: number; mark?: OutcomeMark };

export type Market = {
  id: string;
  category: Category;
  question: string;
  short: string;            // ticker + card label
  yes: number;              // mid price of a YES share in ₦ (0–100) = implied chance %
  closes: string;           // human, WAT
  closesShort: string;
  volume: number;           // ₦ traded
  traders: number;
  depth: number;            // ₦ it takes to move the price by ₦1 (liquidity)
  now: { label: string; value: string; target?: string }; // the underlying number
  settles: { rule: string; source: string; at: string };
  live?: boolean;           // fast market (hourly)
  outcomes?: Outcome[];     // more than two answers; `yes` is then the leader's chance
  ordered?: boolean;        // the answers are ranges in order (price brackets, temperatures): keep that order on screen
  age: number;              // hours since it was listed (demo stand-in for a CMS timestamp, see lib/feed.ts)
  seed: number;
};

export const SPREAD = 2; // YES ask + NO ask = ₦102: ₦1 each side, kept by the market maker

export const markets: Market[] = [
  {
    id: "naira-1450",
    category: "Economy",
    question: "Will the naira close stronger than ₦1,450 to the dollar on 31 December?",
    short: "NAIRA BELOW ₦1,450/$ ON DEC 31",
    yes: 63, closes: "Thu 31 Dec, 4:00 PM WAT", closesShort: "Dec 31",
    volume: 48_200_000, traders: 6104, depth: 160_000,
    now: { label: "Official rate now", value: "₦1,462/$", target: "needs below ₦1,450" },
    settles: { rule: "Yes if the CBN's official closing rate on 31 Dec 2026 is below ₦1,450 to $1. No otherwise.", source: "CBN exchange-rate page (cbn.gov.ng)", at: "Read at 4:00 PM WAT on 31 Dec" },
    age: 400, seed: 11,
  },
  {
    id: "arsenal-mufc",
    category: "Football",
    question: "Will Arsenal beat Manchester United on Saturday?",
    short: "ARSENAL BEAT MAN UTD",
    yes: 58, closes: "Sat 19 Dec, 6:30 PM WAT (kick-off)", closesShort: "Sat",
    volume: 31_750_000, traders: 9820, depth: 140_000,
    now: { label: "Kick-off", value: "Sat, 6:30 PM", target: "a draw is No" },
    settles: { rule: "Yes if Arsenal win after 90 minutes plus stoppage time. A draw or a United win is No. Extra time doesn't count.", source: "Premier League official match report", at: "Settles when the referee ends the match" },
    age: 90, seed: 23,
  },
  {
    id: "btc-6pm",
    category: "Crypto",
    question: "Will Bitcoin be higher at 6:00 PM than it was at 5:00 PM?",
    short: "BTC UP THIS HOUR",
    yes: 52, closes: "Today, 6:00 PM WAT", closesShort: "6 PM",
    volume: 3_420_000, traders: 1302, depth: 40_000, live: true,
    now: { label: "BTC now vs 5 PM", value: "$112,905", target: "5 PM: $112,800" },
    settles: { rule: "Yes if BTC/USD at 6:00:00 PM WAT is higher than at 5:00:00 PM WAT. Equal is No.", source: "Coinbase BTC-USD reference price", at: "Read at 6:00 PM WAT" },
    age: 620, seed: 37,
  },
  {
    id: "btc-120k",
    category: "Crypto",
    question: "Will Bitcoin trade above $120,000 before 1 January?",
    short: "BTC ABOVE $120K BY JAN 1",
    yes: 41, closes: "Thu 31 Dec, 11:59 PM WAT", closesShort: "Dec 31",
    volume: 22_900_000, traders: 4410, depth: 120_000,
    now: { label: "BTC now", value: "$112,905", target: "needs $120,000" },
    settles: { rule: "Yes if any Coinbase BTC-USD one-minute candle trades above $120,000.00 before 1 Jan 2027, 00:00 WAT.", source: "Coinbase BTC-USD candles", at: "Checked continuously until close" },
    age: 700, seed: 41,
  },
  {
    id: "detty-december",
    category: "Culture",
    question: "Will Lagos host 3 or more sold-out stadium concerts this December?",
    short: "3+ SOLD-OUT LAGOS STADIUM SHOWS",
    yes: 77, closes: "Thu 31 Dec, 11:59 PM WAT", closesShort: "Dec 31",
    volume: 12_300_000, traders: 3870, depth: 60_000,
    now: { label: "Sold out so far", value: "2 shows", target: "needs 3" },
    settles: { rule: "Yes if 3 or more concerts at Lagos stadium venues between 1 and 31 Dec are announced sold out by the promoter or ticketing partner.", source: "Promoter and ticketing announcements", at: "Reviewed on 1 Jan by the resolution team" },
    age: 500, seed: 53,
  },
  {
    id: "petrol-1100",
    category: "Economy",
    question: "Will petrol cost more than ₦1,100 a litre in Lagos on 15 January?",
    short: "PETROL ABOVE ₦1,100/L IN LAGOS",
    yes: 34, closes: "Fri 15 Jan, 12:00 PM WAT", closesShort: "Jan 15",
    volume: 9_800_000, traders: 2210, depth: 50_000,
    now: { label: "Lagos pump price", value: "₦1,045/L", target: "needs above ₦1,100" },
    settles: { rule: "Yes if the average Lagos petrol pump price reported for 15 Jan 2027 is above ₦1,100 per litre.", source: "NBS Premium Motor Spirit price watch", at: "Settles on publication" },
    age: 350, seed: 67,
  },
  {
    id: "grammy-ng",
    category: "Culture",
    question: "Will a Nigerian artist win a Grammy in February?",
    short: "NIGERIAN GRAMMY WIN",
    yes: 48, closes: "Sun 7 Feb, Grammy night", closesShort: "Feb 7",
    volume: 7_100_000, traders: 3015, depth: 45_000,
    now: { label: "Nominations", value: "4 Nigerian acts", target: "any one win is Yes" },
    settles: { rule: "Yes if any artist born in Nigeria or holding Nigerian citizenship wins any Grammy at the 2027 ceremony.", source: "Recording Academy winners list", at: "Settles when the list is published" },
    age: 800, seed: 79,
  },
  {
    id: "inflation-15",
    category: "Economy",
    question: "Will Nigeria's inflation rate drop below 15% in the January report?",
    short: "INFLATION BELOW 15% IN JAN",
    yes: 8, closes: "Mon 15 Feb, report day", closesShort: "Feb 15",
    volume: 4_600_000, traders: 1180, depth: 5_000,
    now: { label: "Last reported", value: "18.2%", target: "needs below 15%" },
    settles: { rule: "Yes if the headline year-on-year inflation rate for January 2027 is below 15.0%.", source: "National Bureau of Statistics CPI report", at: "Settles on publication" },
    age: 260, seed: 83,
  },
  {
    id: "fintech-100m",
    category: "Tech",
    question: "Will a Nigerian fintech announce a $100M+ funding round before April?",
    short: "NG FINTECH $100M+ RAISE",
    yes: 22, closes: "Wed 31 Mar, 11:59 PM WAT", closesShort: "Mar 31",
    volume: 5_250_000, traders: 940, depth: 30_000,
    now: { label: "Largest round this year", value: "$62M", target: "needs $100M+" },
    settles: { rule: "Yes if a company headquartered in Nigeria with fintech as its main business publicly announces a single equity round of $100M or more.", source: "Company announcement, confirmed by two outlets", at: "Reviewed by the resolution team" },
    age: 110, seed: 97,
  },
  {
    id: "nye-rain",
    category: "Lagos",
    question: "Will it rain in Lagos on New Year's Eve?",
    short: "RAIN IN LAGOS ON NYE",
    yes: 12, closes: "Thu 31 Dec, 11:59 PM WAT", closesShort: "Dec 31",
    volume: 2_900_000, traders: 1650, depth: 15_000,
    now: { label: "Season", value: "Harmattan", target: "any rain at Ikeja" },
    settles: { rule: "Yes if NiMet's Ikeja station records 0.1 mm of rain or more on 31 Dec 2026.", source: "NiMet daily station report, Ikeja", at: "Settles on publication" },
    age: 96, seed: 101,
  },
  // ── Round 6: twenty more, seven with more than two answers ──
  {
    id: "election-2027",
    category: "Politics",
    question: "Which party wins Nigeria's 2027 presidential election?",
    short: "2027 PRESIDENTIAL WINNER",
    yes: 57, closes: "When polls open on election day", closesShort: "Election day",
    volume: 96_400_000, traders: 18_240, depth: 260_000,
    now: { label: "Leading", value: "APC 57%", target: "one party wins" },
    settles: { rule: "Settles to the party of the candidate INEC declares winner of the 2027 presidential election. A rerun keeps the market open until a winner is declared.", source: "INEC declaration of results", at: "Settles when INEC declares the winner" },
    outcomes: [
      { id: "apc", label: "APC", yes: 57, mark: { kind: "initials", text: "APC" } },
      { id: "adc", label: "ADC", yes: 30, mark: { kind: "initials", text: "ADC" } },
      { id: "pdp", label: "PDP", yes: 6, mark: { kind: "initials", text: "PDP" } },
      { id: "lp", label: "Labour Party", yes: 4, mark: { kind: "initials", text: "LP" } },
      { id: "other", label: "Another party", yes: 3 },
    ],
    age: 5, seed: 131,
  },
  {
    id: "grid-jan",
    category: "Economy",
    question: "Will the national grid collapse in January?",
    short: "GRID COLLAPSE IN JANUARY",
    yes: 52, closes: "Sun 31 Jan, 11:59 PM WAT", closesShort: "Jan 31",
    volume: 6_800_000, traders: 3_420, depth: 40_000,
    now: { label: "Grid now", value: "Holding", target: "any collapse is Yes" },
    settles: { rule: "Yes if the Transmission Company of Nigeria confirms a full or partial collapse of the national grid between 1 and 31 Jan 2027.", source: "TCN statements", at: "Reviewed on 1 Feb by the resolution team" },
    age: 13, seed: 137,
  },
  {
    id: "cbn-mpc",
    category: "Economy",
    question: "What will the CBN do with interest rates at its next meeting?",
    short: "CBN RATE DECISION",
    yes: 54, closes: "When the MPC announces", closesShort: "Next MPC",
    volume: 14_900_000, traders: 2_860, depth: 90_000,
    now: { label: "Leading", value: "Hold 54%", target: "one decision" },
    settles: { rule: "Settles on the change to the Monetary Policy Rate announced after the CBN's next Monetary Policy Committee meeting. A change between brackets rounds up to the next bracket.", source: "CBN MPC communiqué", at: "Settles when the communiqué is published" },
    outcomes: [
      { id: "hold", label: "Hold", yes: 54 },
      { id: "cut-small", label: "Cut 50 bps or less", yes: 31 },
      { id: "cut-big", label: "Cut more than 50 bps", yes: 10 },
      { id: "raise", label: "Raise", yes: 5 },
    ],
    age: 21, seed: 139,
  },
  {
    id: "naira-jan29",
    category: "Economy",
    question: "Where will the naira close against the dollar on 29 January?",
    short: "NAIRA CLOSE ON JAN 29",
    yes: 41, closes: "Fri 29 Jan, 4:00 PM WAT", closesShort: "Jan 29",
    volume: 11_300_000, traders: 2_190, depth: 70_000,
    now: { label: "Official rate now", value: "₦1,462/$", target: "one bracket" },
    settles: { rule: "Settles to the bracket that holds the CBN's official closing rate on 29 Jan 2027. A rate on a boundary goes to the higher bracket.", source: "CBN exchange-rate page (cbn.gov.ng)", at: "Read at 4:00 PM WAT on 29 Jan" },
    ordered: true,
    outcomes: [
      { id: "lt1400", label: "Under ₦1,400", yes: 8 },
      { id: "1400", label: "₦1,400 to ₦1,449", yes: 27 },
      { id: "1450", label: "₦1,450 to ₦1,499", yes: 41 },
      { id: "1500", label: "₦1,500 or more", yes: 24 },
    ],
    age: 34, seed: 149,
  },
  {
    id: "album-2027",
    category: "Culture",
    question: "Whose album drops first in 2027?",
    short: "FIRST BIG ALBUM OF 2027",
    yes: 24, closes: "When the first one drops", closesShort: "First drop",
    volume: 8_700_000, traders: 4_910, depth: 45_000,
    now: { label: "Leading", value: "Wizkid 24%", target: "first album wins" },
    settles: { rule: "Settles to the first of these artists to release a new full studio album in 2027 on major streaming services. EPs, deluxe editions and compilations don't count.", source: "Apple Music and Spotify release dates", at: "Settles on release day" },
    outcomes: [
      { id: "wizkid", label: "Wizkid", yes: 24, mark: { kind: "initials", text: "WZ" } },
      { id: "burna", label: "Burna Boy", yes: 22, mark: { kind: "initials", text: "BB" } },
      { id: "davido", label: "Davido", yes: 19, mark: { kind: "initials", text: "DV" } },
      { id: "rema", label: "Rema", yes: 18, mark: { kind: "initials", text: "RM" } },
      { id: "asake", label: "Asake", yes: 17, mark: { kind: "initials", text: "AS" } },
    ],
    age: 50, seed: 151,
  },
  {
    id: "afcon-2027",
    category: "Football",
    question: "Who wins AFCON 2027?",
    short: "AFCON 2027 WINNER",
    yes: 24, closes: "When the final kicks off", closesShort: "Final",
    volume: 38_600_000, traders: 12_400, depth: 180_000,
    now: { label: "Leading", value: "Morocco 24%", target: "one winner" },
    settles: { rule: "Settles to the team that wins the 2027 Africa Cup of Nations final, including extra time and penalties.", source: "CAF official match report", at: "Settles at the end of the final" },
    outcomes: [
      { id: "ma", label: "Morocco", yes: 24, mark: { kind: "flag", c: "ma" } },
      { id: "sn", label: "Senegal", yes: 18, mark: { kind: "flag", c: "sn" } },
      { id: "ng", label: "Nigeria", yes: 17, mark: { kind: "flag", c: "ng" } },
      { id: "eg", label: "Egypt", yes: 13, mark: { kind: "flag", c: "eg" } },
      { id: "ci", label: "Côte d'Ivoire", yes: 12, mark: { kind: "flag", c: "ci" } },
      { id: "other", label: "Another team", yes: 16 },
    ],
    age: 300, seed: 157,
  },
  {
    id: "epl-2027",
    category: "Football",
    question: "Who wins the Premier League this season?",
    short: "PREMIER LEAGUE WINNER",
    yes: 41, closes: "Sun 23 May, final day", closesShort: "May 23",
    volume: 44_100_000, traders: 15_300, depth: 200_000,
    now: { label: "Leading", value: "Arsenal 41%", target: "one champion" },
    settles: { rule: "Settles to the club that finishes first in the 2026/27 Premier League table.", source: "Premier League official table", at: "Settles when the title is decided" },
    outcomes: [
      { id: "ars", label: "Arsenal", yes: 41, mark: { kind: "kit", abbr: "ARS", bg: "#DB0007", fg: "#FFFFFF", ring: "#FFFFFF" } },
      { id: "mci", label: "Man City", yes: 27, mark: { kind: "kit", abbr: "MCI", bg: "#6CABDD", fg: "#1C2C5B", ring: "#FFFFFF" } },
      { id: "liv", label: "Liverpool", yes: 18, mark: { kind: "kit", abbr: "LIV", bg: "#C8102E", fg: "#F6EB61", ring: "#00B2A9" } },
      { id: "che", label: "Chelsea", yes: 8, mark: { kind: "kit", abbr: "CHE", bg: "#034694", fg: "#FFFFFF", ring: "#DBA111" } },
      { id: "other", label: "Another club", yes: 6 },
    ],
    age: 520, seed: 163,
  },
  {
    id: "lagos-heat",
    category: "Lagos",
    question: "How hot will Lagos get on New Year's Day?",
    short: "LAGOS HIGH ON JAN 1",
    yes: 38, closes: "Fri 1 Jan, 6:00 AM WAT", closesShort: "Jan 1",
    volume: 2_400_000, traders: 1_310, depth: 15_000,
    now: { label: "Last week's highs", value: "32 to 34°C", target: "one bracket" },
    settles: { rule: "Settles to the bracket that holds the highest temperature NiMet records at Ikeja on 1 Jan 2027. A whole degree on a boundary goes to the higher bracket.", source: "NiMet daily station report, Ikeja", at: "Settles on publication" },
    ordered: true,
    outcomes: [
      { id: "lt31", label: "Below 31°C", yes: 9 },
      { id: "31", label: "31 to 32°C", yes: 29 },
      { id: "33", label: "33 to 34°C", yes: 38 },
      { id: "35", label: "35°C or hotter", yes: 24 },
    ],
    age: 160, seed: 167,
  },
  {
    id: "osimhen-goal",
    category: "Football",
    question: "Will Victor Osimhen score in Galatasaray's next league match?",
    short: "OSIMHEN TO SCORE",
    yes: 46, closes: "Sun 20 Dec, at kick-off", closesShort: "Sun",
    volume: 5_900_000, traders: 3_770, depth: 35_000,
    now: { label: "Form", value: "Scored in 3 of his last 5", target: "any goal is Yes" },
    settles: { rule: "Yes if Victor Osimhen scores in Galatasaray's next Süper Lig match, including stoppage time. Own goals don't count. If he doesn't play, No.", source: "Süper Lig official match report", at: "Settles at the final whistle" },
    age: 140, seed: 173,
  },
  {
    id: "mtn-data",
    category: "Tech",
    question: "Will MTN Nigeria raise its data prices before March?",
    short: "MTN DATA PRICE RISE",
    yes: 31, closes: "Sun 28 Feb, 11:59 PM WAT", closesShort: "Feb 28",
    volume: 4_100_000, traders: 2_650, depth: 25_000,
    now: { label: "Prices now", value: "Unchanged", target: "any rise is Yes" },
    settles: { rule: "Yes if MTN Nigeria raises the price of any of its standard data bundles before 1 Mar 2027.", source: "MTN Nigeria tariff page and announcements", at: "Reviewed on 1 Mar by the resolution team" },
    age: 210, seed: 179,
  },
  {
    id: "eth-5k",
    category: "Crypto",
    question: "Will Ethereum trade above $5,000 before 1 February?",
    short: "ETH ABOVE $5K BY FEB 1",
    yes: 18, closes: "Sun 31 Jan, 11:59 PM WAT", closesShort: "Jan 31",
    volume: 9_200_000, traders: 2_340, depth: 50_000,
    now: { label: "ETH now", value: "$3,950", target: "needs $5,000" },
    settles: { rule: "Yes if any Coinbase ETH-USD one-minute candle trades above $5,000.00 before 1 Feb 2027, 00:00 WAT.", source: "Coinbase ETH-USD candles", at: "Checked continuously until close" },
    age: 380, seed: 181,
  },
  {
    id: "usdt-1500",
    category: "Crypto",
    question: "Will one USDT cost more than ₦1,500 on Nigerian P2P markets before February?",
    short: "USDT ABOVE ₦1,500",
    yes: 29, closes: "Sun 31 Jan, 11:59 PM WAT", closesShort: "Jan 31",
    volume: 7_600_000, traders: 2_980, depth: 45_000,
    now: { label: "P2P rate now", value: "₦1,468", target: "needs above ₦1,500" },
    settles: { rule: "Yes if the noon average of the three largest Nigerian P2P USDT order books is above ₦1,500 on any day before 1 Feb 2027.", source: "Daily noon snapshot of the three largest P2P order books", at: "Checked daily at 12:00 PM WAT" },
    age: 240, seed: 191,
  },
  {
    id: "third-mainland",
    category: "Lagos",
    question: "Will Third Mainland Bridge fully close for repairs in January?",
    short: "THIRD MAINLAND FULL CLOSURE",
    yes: 14, closes: "Sun 31 Jan, 11:59 PM WAT", closesShort: "Jan 31",
    volume: 3_300_000, traders: 2_120, depth: 20_000,
    now: { label: "Bridge now", value: "Open both ways", target: "a full closure is Yes" },
    settles: { rule: "Yes if Third Mainland Bridge is closed to all traffic in both directions at any time in January 2027 for repairs, as announced by the Federal Ministry of Works or Lagos State.", source: "Federal Ministry of Works and Lagos State announcements", at: "Reviewed on 1 Feb by the resolution team" },
    age: 180, seed: 193,
  },
  {
    id: "blue-line-nye",
    category: "Lagos",
    question: "Will the Lagos Blue Line run trains past 10 PM on New Year's Eve?",
    short: "BLUE LINE LATE ON NYE",
    yes: 41, closes: "Thu 31 Dec, 10:00 PM WAT", closesShort: "Dec 31",
    volume: 1_900_000, traders: 1_040, depth: 12_000,
    now: { label: "Service", value: "Normal hours", target: "a train after 10 PM" },
    settles: { rule: "Yes if a Blue Line passenger train departs any station after 10:00 PM on 31 Dec 2026, as confirmed by LAMATA.", source: "LAMATA service notices", at: "Settles on 1 Jan" },
    age: 120, seed: 197,
  },
  {
    id: "davido-wizkid",
    category: "Culture",
    question: "Will Davido and Wizkid release a song together before July?",
    short: "DAVIDO X WIZKID SONG",
    yes: 12, closes: "Wed 30 Jun, 11:59 PM WAT", closesShort: "Jun 30",
    volume: 6_300_000, traders: 5_210, depth: 7_000,
    now: { label: "Now", value: "Nothing announced", target: "a joint release is Yes" },
    settles: { rule: "Yes if an official song credited to both Davido and Wizkid is released on major streaming services before 1 Jul 2027.", source: "Apple Music and Spotify credits", at: "Settles on release" },
    age: 330, seed: 199,
  },
  {
    id: "nollywood-1bn",
    category: "Culture",
    question: "Will a Nollywood film make ₦1 billion at the box office this festive season?",
    short: "₦1B NOLLYWOOD FILM",
    yes: 63, closes: "Sun 31 Jan, 11:59 PM WAT", closesShort: "Jan 31",
    volume: 4_700_000, traders: 2_270, depth: 28_000,
    now: { label: "Top film so far", value: "₦640M", target: "needs ₦1B" },
    settles: { rule: "Yes if any Nollywood film released between 1 Dec 2026 and 31 Jan 2027 passes ₦1 billion in Nigerian cinema takings, as reported by FilmOne or CEAN.", source: "FilmOne and CEAN box office reports", at: "Settles on the first report past ₦1B" },
    age: 190, seed: 211,
  },
  {
    id: "dangote-900",
    category: "Economy",
    question: "Will petrol drop below ₦900 a litre at Lagos filling stations before February?",
    short: "PETROL BELOW ₦900/L",
    yes: 9, closes: "Sun 31 Jan, 11:59 PM WAT", closesShort: "Jan 31",
    volume: 5_400_000, traders: 2_480, depth: 30_000,
    now: { label: "Lagos pump price", value: "₦1,045/L", target: "needs below ₦900" },
    settles: { rule: "Yes if the average Lagos petrol pump price reported for any day before 1 Feb 2027 is below ₦900 per litre.", source: "NBS Premium Motor Spirit price watch", at: "Settles on publication" },
    age: 270, seed: 223,
  },
  {
    id: "gdp-q4",
    category: "Economy",
    question: "Will Nigeria's economy grow faster than 4% in the last quarter of 2026?",
    short: "Q4 GDP ABOVE 4%",
    yes: 44, closes: "When NBS publishes Q4 GDP", closesShort: "Feb",
    volume: 3_800_000, traders: 960, depth: 22_000,
    now: { label: "Last quarter", value: "3.9%", target: "needs above 4.0%" },
    settles: { rule: "Yes if the first published real GDP growth rate for Q4 2026, year on year, is above 4.0%.", source: "National Bureau of Statistics GDP report", at: "Settles on publication" },
    age: 450, seed: 227,
  },
  {
    id: "starlink-price",
    category: "Tech",
    question: "Will Starlink cut its kit price in Nigeria before March?",
    short: "STARLINK KIT PRICE CUT",
    yes: 23, closes: "Sun 28 Feb, 11:59 PM WAT", closesShort: "Feb 28",
    volume: 2_700_000, traders: 1_380, depth: 16_000,
    now: { label: "Kit price", value: "Unchanged", target: "any cut is Yes" },
    settles: { rule: "Yes if Starlink's standard kit price on its Nigerian order page falls below its 1 Jan 2027 price before 1 Mar 2027. Time-limited promo codes don't count.", source: "Starlink Nigeria order page", at: "Checked daily" },
    age: 600, seed: 229,
  },
  {
    id: "flutterwave-ipo",
    category: "Tech",
    question: "Will Flutterwave name a date for its stock market listing before July?",
    short: "FLUTTERWAVE IPO DATE",
    yes: 11, closes: "Wed 30 Jun, 11:59 PM WAT", closesShort: "Jun 30",
    volume: 3_100_000, traders: 870, depth: 6_000,
    now: { label: "Now", value: "No date set", target: "a named date is Yes" },
    settles: { rule: "Yes if Flutterwave publicly names a date for its shares to start trading on any stock exchange before 1 Jul 2027.", source: "Company announcement or exchange filing", at: "Reviewed by the resolution team" },
    age: 720, seed: 233,
  },
];

export const categories: ("All" | Category)[] = ["All", "Football", "Politics", "Economy", "Crypto", "Culture", "Lagos", "Tech"];

export function getMarket(id: string) {
  return markets.find((m) => m.id === id);
}

// ── Outcomes (round 6) ──
// Prices live in one map. A two-answer market's key is its id; each outcome of a bigger market gets
// its own key, "market~outcome", and trades exactly like a two-answer market on that outcome.
export const legKey = (marketId: string, outcomeId?: string) => (outcomeId ? `${marketId}~${outcomeId}` : marketId);

/** Every price key with its opening price. */
export function openingPrices(): Record<string, number> {
  const out: Record<string, number> = {};
  for (const m of markets) {
    if (m.outcomes) for (const o of m.outcomes) out[legKey(m.id, o.id)] = o.yes;
    else out[m.id] = m.yes;
  }
  return out;
}

/** A price key back to its market (and outcome, if it has one). */
export function resolveKey(key: string): { m: Market; o?: Outcome } | undefined {
  const [mid, oid] = key.split("~");
  const m = getMarket(mid);
  if (!m) return undefined;
  if (!oid) return { m };
  const o = m.outcomes?.find((x) => x.id === oid);
  return o ? { m, o } : undefined;
}

/** A bigger market's outcomes at live prices, most likely first. */
export function ranked(m: Market, prices: Record<string, number>) {
  return (m.outcomes ?? [])
    .map((o) => ({ o, p: prices[legKey(m.id, o.id)] ?? o.yes }))
    .sort((a, b) => b.p - a.p);
}

/** The order to show answers in: ranges keep their order, everything else goes most likely first. */
export function shown(m: Market, prices: Record<string, number>) {
  const r = ranked(m, prices);
  return m.ordered ? r.sort((a, b) => m.outcomes!.indexOf(a.o) - m.outcomes!.indexOf(b.o)) : r;
}

/** The answer the market opened with as most likely: what the gist and the pinned takes argue about. */
export const leaderOf = (m: Market) => m.outcomes?.reduce((a, o) => (o.yes > a.yes ? o : a));

/** The headline chance for any market: its Yes price, or its leading outcome's. */
export function lead(m: Market, prices: Record<string, number>) {
  if (!m.outcomes) return { p: prices[m.id] ?? m.yes, label: undefined as string | undefined };
  const top = ranked(m, prices)[0];
  return { p: top.p, label: top.o.label };
}

// ── Pricing ──────────────────────────────────────────────

export type Side = "yes" | "no";

/** What you pay for one share right now (the ask). */
export function ask(yesMid: number, side: Side) {
  const mid = side === "yes" ? yesMid : 100 - yesMid;
  return Math.min(99, mid + SPREAD / 2);
}

/** What one share is worth if you sell right now (the bid). */
export function bid(yesMid: number, side: Side) {
  const mid = side === "yes" ? yesMid : 100 - yesMid;
  return Math.max(1, mid - SPREAD / 2);
}

export type Quote = {
  side: Side;
  amount: number;
  start: number;     // ask before your order
  avg: number;       // average fill price
  end: number;       // price after your order
  shares: number;    // whole shares
  cost: number;      // shares × avg
  change: number;    // amount − cost, stays in your wallet
  payout: number;    // shares × ₦100
  profit: number;
  impact: number;    // (avg − start) / start
  chance: number;    // the market's chance for this side, %
};

/** Linear price impact: every `depth` naira moves the price by ₦1. */
export function quote(m: Pick<Market, "depth">, yesMid: number, side: Side, amount: number): Quote {
  const start = ask(yesMid, side);
  const move = amount / m.depth;
  const end = Math.min(99, start + move);
  const avg = Math.min(99, start + move / 2);
  const shares = amount > 0 ? Math.floor(amount / avg) : 0;
  const cost = Math.round(shares * avg * 100) / 100;
  const payout = shares * 100;
  return {
    side, amount, start, avg, end, shares, cost,
    change: Math.round((amount - cost) * 100) / 100,
    payout, profit: Math.round((payout - cost) * 100) / 100,
    impact: start ? (avg - start) / start : 0,
    chance: side === "yes" ? yesMid : 100 - yesMid,
  };
}

// ── Price history (deterministic, so server and client agree) ──

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** 60 points ending at the current price. */
export function history(m: Market, points = 60) {
  const r = rng(m.seed);
  const out: number[] = new Array(points);
  let v = m.yes;
  out[points - 1] = v;
  for (let i = points - 2; i >= 0; i--) {
    v = Math.max(2, Math.min(98, v + (r() - 0.5) * 6));
    out[i] = v;
  }
  return out;
}

// ── Formatting ──
export const naira = (n: number, dp = 0) =>
  "₦" + n.toLocaleString("en-NG", { minimumFractionDigits: dp, maximumFractionDigits: dp });

export const compact = (n: number) =>
  n >= 1_000_000 ? `₦${(n / 1_000_000).toFixed(1)}M` : n >= 1_000 ? `₦${Math.round(n / 1000)}K` : naira(n);

// ── The settled market (resolution page) ──
export const settled = {
  id: "naira-dec12",
  category: "Economy" as Category,
  question: "Will the naira close stronger than ₦1,480 to the dollar on 12 December?",
  outcome: "yes" as Side,
  finalYes: 71, // price just before settlement
  result: { label: "CBN official closing rate, 12 Dec", value: "₦1,471.30/$", verdict: "Below ₦1,480, so Yes." },
  source: "CBN exchange-rate page (cbn.gov.ng), read at 4:00 PM WAT",
  position: { side: "yes" as Side, shares: 120, avg: 54.2 },
  traders: { yes: 3920, no: 1610 },
};
