// "Here's the gist": the context that makes a market worth an opinion.
// Each market gets a one-line hook, the case people make for each side (same weight, same style,
// so the gist adds heat without pushing anyone to a side), and a search for live headlines.
// The hook and the cases are written for this demo; the headlines are real and live (Google News).

export type Gist = {
  hook: string;
  yes: string[];
  no: string[];
  /**
   * Google News search for live headlines, or null. Price markets (naira, Bitcoin, petrol, inflation,
   * fintech) get none: real headlines quote real prices, and this demo's prices are made up, so the
   * two would contradict each other on screen. Event markets can't clash, so they stay live.
   */
  news: string | null;
};

export const gists: Record<string, Gist> = {
  "naira-1450": {
    hook: "The naira is ₦12 from the line, and December is when everybody wants dollars.",
    yes: ["The CBN has been selling dollars to steady the naira.", "Remittances jump over the holidays as people send money home."],
    no: ["Import bills and school fees abroad pull dollars out in December.", "₦12 is a lot of ground to make up in two weeks."],
    news: null,
  },
  "arsenal-mufc": {
    hook: "Arsenal at home to United. Every viewing centre in Surulere has already called it.",
    yes: ["Arsenal are at home, with the whole Emirates behind them.", "United have to come out and attack, and that leaves space."],
    no: ["Big games get cagey, and a draw counts as No.", "United love nothing more than spoiling an Arsenal party."],
    news: "Arsenal Manchester United",
  },
  "btc-6pm": {
    hook: "Bitcoin is a hair above its 5 PM price. One sharp candle can wipe that out.",
    yes: ["It's above the 5 PM price right now.", "The hour has been drifting up."],
    no: ["$100 is nothing for Bitcoin; one wick erases it.", "Exactly equal at 6 PM counts as No."],
    news: null,
  },
  "btc-120k": {
    hook: "$7,095 to go with two weeks left. Bitcoin has moved that much in a day before.",
    yes: ["A 6% move in two weeks is ordinary for Bitcoin.", "Year-end rallies have happened before."],
    no: ["It has to trade above $120,000 on Coinbase, not just get close.", "Holiday trading is thin, and rallies stall."],
    news: null,
  },
  "detty-december": {
    hook: "Two Lagos stadium shows have sold out. One more and it's a Yes.",
    yes: ["December is peak season, and every flight home is full.", "Big names save their Lagos dates for the last week of the year."],
    no: ["It only counts if the promoter or ticket partner announces the sell-out.", "Clashing dates can split the same crowd."],
    news: "Lagos concert December sold out",
  },
  "petrol-1100": {
    hook: "Lagos pumps sit at ₦1,045. Does January push it past ₦1,100?",
    yes: ["Holiday travel pushes demand up.", "Any slide in the naira shows up at the pump."],
    no: ["Local refining has added supply this year.", "₦55 in a month is a big jump."],
    news: null,
  },
  "grammy-ng": {
    hook: "Four Nigerian acts are nominated. Only one of them needs to win.",
    yes: ["Four chances, and Nigerians have won Grammys before.", "Afrobeats has never been bigger abroad."],
    no: ["South African and Ghanaian nominees are strong this year.", "Most nominees go home with nothing."],
    news: "Nigerian Grammy nominations",
  },
  "inflation-15": {
    hook: "Inflation was 18.2% last time. It needs to drop more than three points in one report.",
    yes: ["The new base year has pulled the headline number down before.", "Food prices tend to ease after harvest."],
    no: ["Three points in one month would be a huge drop.", "December spending pushes prices up."],
    news: null,
  },
  "fintech-100m": {
    hook: "The biggest Nigerian fintech raise this year is $62M. Somebody has to nearly double it.",
    yes: ["Big rounds often land in the first quarter.", "Late-stage fintechs need fresh money to keep growing."],
    no: ["$100M rounds are rare for African startups.", "It has to be one round, public, and confirmed by two outlets."],
    news: null,
  },
  "nye-rain": {
    hook: "It's harmattan. Rain on New Year's Eve would be a shock, not a forecast.",
    yes: ["Lagos has had odd December showers before.", "It only takes 0.1 mm at Ikeja."],
    no: ["The dry season is in full swing.", "Harmattan haze usually means no rain at all."],
    news: "Lagos weather harmattan",
  },
  "election-2027": {
    hook: "The first market on 2027. Coalitions are still forming, and the price moves with every defection.",
    yes: ["APC holds the presidency and the most governors.", "Incumbents rarely lose in Nigeria once the machine is rolling."],
    no: ["The opposition is trying to unite behind one ticket for the first time since 2015.", "Cost of living is the loudest issue, and it lands on whoever is in power."],
    news: "Nigeria 2027 presidential election",
  },
  "grid-jan": {
    hook: "The grid has gone down more than once this year. January asks if it can hold for a whole month.",
    yes: ["Collapses have come in clusters when gas supply drops.", "Harmattan dust and low water levels strain the hydro plants."],
    no: ["TCN says new spinning reserves are in place.", "A full month without a collapse has happened before."],
    news: "national grid collapse Nigeria",
  },
  "cbn-mpc": {
    hook: "Four ways the CBN can go. The crowd leans hold, and the bond market is starting to price a cut.",
    yes: ["Inflation is still above the CBN's comfort zone.", "Holding protects the naira while it finds its footing."],
    no: ["Inflation has fallen for months, which gives room to cut.", "Businesses are asking loudly for cheaper loans."],
    news: "CBN Monetary Policy Committee",
  },
  "naira-jan29": {
    hook: "Not just above or below. Pick the bracket you think the naira lands in on 29 January.",
    yes: ["The naira has held between ₦1,450 and ₦1,500 for most of the quarter.", "January dollar demand is lower once the holidays end."],
    no: ["One shock to oil prices moves the rate a whole bracket.", "School fees abroad are paid in January, and that pulls dollars out."],
    news: null,
  },
  "album-2027": {
    hook: "Five artists, all overdue. Whoever drops first owns the first quarter of 2027.",
    yes: ["Wizkid has teased new music all December.", "A January drop has worked for him before."],
    no: ["Labels like to wait for the festive noise to clear.", "Any of the other four could surprise-drop on a Friday."],
    news: "Afrobeats new album 2027",
  },
  "afcon-2027": {
    hook: "AFCON comes to East Africa in 2027. Morocco lead the crowd, the Super Eagles sit third.",
    yes: ["Morocco have the deepest squad on the continent.", "They have been the most consistent team in Africa for four years."],
    no: ["AFCON favourites have a long history of going home early.", "East African conditions are new for most of the top teams."],
    news: "AFCON 2027",
  },
  "epl-2027": {
    hook: "Five clubs, one title. Arsenal lead the crowd at the halfway point.",
    yes: ["Arsenal have the best defence in the league.", "They have been top for most of the season."],
    no: ["City have won from behind before.", "A long injury list in spring can undo a title race."],
    news: "Premier League title race",
  },
  "lagos-heat": {
    hook: "New Year's Day in Lagos is usually hot and hazy. The question is how hot.",
    yes: ["The last week has topped out between 32 and 34°C.", "Clear harmattan afternoons push the high up."],
    no: ["Thick harmattan haze can keep the high down.", "A sea breeze on the day can knock a degree or two off."],
    news: null,
  },
  "osimhen-goal": {
    hook: "Osimhen has scored in three of his last five. One match, one question.",
    yes: ["He takes the penalties.", "Galatasaray create more chances than anyone in the league."],
    no: ["Strikers go quiet even in good runs.", "If he is rested or subbed early, it's No."],
    news: "Victor Osimhen Galatasaray",
  },
  "mtn-data": {
    hook: "Telcos raised prices last year. The question is whether MTN goes again before March.",
    yes: ["Running costs keep rising with diesel and the dollar.", "Regulators have allowed increases before."],
    no: ["The last increase caused a public backlash.", "The regulator has said the next one needs approval first."],
    news: "MTN Nigeria data price",
  },
  "eth-5k": {
    hook: "Ethereum needs about 27% in six weeks. It has done that before, but not often.",
    yes: ["ETH moves faster than Bitcoin when the market turns up.", "New fund inflows have picked up this month."],
    no: ["$5,000 would be a new all-time high.", "Six weeks is a short window for a move this big."],
    news: null,
  },
  "usdt-1500": {
    hook: "The P2P rate usually runs a little above the official one. ₦32 more and it crosses the line.",
    yes: ["P2P demand spikes when people pay for things abroad.", "The gap to the official rate widens in busy months."],
    no: ["The official rate has been steady, and P2P tends to follow.", "January is quieter than December."],
    news: null,
  },
  "third-mainland": {
    hook: "Repairs have closed one direction before. A full closure is rarer, and everyone on the Island would feel it.",
    yes: ["Inspections flagged joints that need work.", "January has lower traffic than the rest of the year."],
    no: ["Full closures are usually split into weekends and one direction at a time.", "Lagos tends to give weeks of notice, and none has come yet."],
    news: "Third Mainland Bridge closure",
  },
  "blue-line-nye": {
    hook: "The Blue Line normally stops before 10 PM. New Year's Eve is the night people would ride it latest.",
    yes: ["LAMATA has run extended hours for big events before.", "Crowds heading to the Island make a strong case."],
    no: ["Late service needs extra staff and security on a holiday.", "Nothing has been announced yet."],
    news: "Lagos Blue Line rail",
  },
  "davido-wizkid": {
    hook: "Fans have waited years for this one. One post from either side moves the price.",
    yes: ["They have been seen together more this year.", "A joint song would be the biggest release of the year."],
    no: ["Both camps have said no before.", "Six months is not long in label time."],
    news: "Davido Wizkid",
  },
  "nollywood-1bn": {
    hook: "The festive season is Nollywood's biggest box office window. ₦1 billion is the number everyone wants.",
    yes: ["The top film is already past ₦640 million.", "January holidays keep cinemas full."],
    no: ["Takings usually slow down after the first three weeks.", "The last ₦360 million is the hardest part."],
    news: "Nollywood box office",
  },
  "dangote-900": {
    hook: "Petrol is around ₦1,045 in Lagos. Below ₦900 would need a big cut from the refinery.",
    yes: ["Local refining has already brought prices down this year.", "A price war between importers and the refinery is possible."],
    no: ["₦145 is a big drop in six weeks.", "Crude prices and the naira both have to cooperate."],
    news: null,
  },
  "gdp-q4": {
    hook: "Growth was 3.9% last quarter. The question is whether the year ends above 4%.",
    yes: ["Oil output rose in the last quarter.", "Festive spending lifts trade and services."],
    no: ["High prices have held back what households spend.", "First estimates are often revised later, but only the first one counts here."],
    news: null,
  },
  "starlink-price": {
    hook: "Starlink has changed its Nigerian prices before. A kit price cut would bring in a lot of new users.",
    yes: ["Starlink has cut kit prices in other African countries.", "More competitors are arriving."],
    no: ["The last change in Nigeria was an increase.", "A promo code doesn't count, only a real price cut."],
    news: "Starlink Nigeria price",
  },
  "flutterwave-ipo": {
    hook: "Flutterwave has talked about listing for years. This market asks for a real date, not more talk.",
    yes: ["The company has said it is preparing to list.", "Fintech listings abroad have picked up again."],
    no: ["Naming a date is a big step, and markets are choppy.", "There is no filing yet."],
    news: null,
  },
};
