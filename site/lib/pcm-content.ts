// Market content in Nigerian Pidgin: the questions and the gist. The settlement rules stay in English
// (see lib/i18n.tsx). tests/i18n.test.ts checks every market has a Pidgin question and a full gist.
import type { Gist } from "./gist";

export const pcmQuestions: Record<string, string> = {
  "naira-1450": "Naira go strong pass ₦1,450 to dollar on 31 December?",
  "arsenal-mufc": "Arsenal go beat Manchester United this Saturday?",
  "btc-6pm": "Bitcoin go high pass for 6:00 PM than how e be for 5:00 PM?",
  "btc-120k": "Bitcoin go trade pass $120,000 before 1 January?",
  "detty-december": "Lagos go get 3 or more stadium shows wey sold out this December?",
  "petrol-1100": "Petrol go cost pass ₦1,100 per litre for Lagos on 15 January?",
  "grammy-ng": "Naija artist go win Grammy for February?",
  "inflation-15": "Naija inflation go drop below 15% for the January report?",
  "fintech-100m": "Naija fintech go announce $100M+ funding before April?",
  "nye-rain": "Rain go fall for Lagos on New Year's Eve?",
  "naira-dec12": "Naira go close strong pass ₦1,480 to dollar on 12 December?",
  "election-2027": "Which party go win Nigeria 2027 presidential election?",
  "grid-jan": "National grid go collapse for January?",
  "cbn-mpc": "Wetin CBN go do with interest rate for di next meeting?",
  "naira-jan29": "Where naira go close against dollar on 29 January?",
  "album-2027": "Whose album go drop first for 2027?",
  "afcon-2027": "Who go win AFCON 2027?",
  "epl-2027": "Who go win Premier League dis season?",
  "lagos-heat": "How hot Lagos go be for New Year's Day?",
  "osimhen-goal": "Osimhen go score for Galatasaray next league match?",
  "mtn-data": "MTN Nigeria go increase data price before March?",
  "eth-5k": "Ethereum go trade pass $5,000 before 1 February?",
  "usdt-1500": "One USDT go cost pass ₦1,500 for Naija P2P before February?",
  "third-mainland": "Third Mainland Bridge go close finish for repair for January?",
  "blue-line-nye": "Lagos Blue Line go run train pass 10 PM for New Year's Eve?",
  "davido-wizkid": "Davido and Wizkid go release song together before July?",
  "nollywood-1bn": "Nollywood film go make ₦1 billion for cinema dis festive season?",
  "dangote-900": "Petrol go drop under ₦900 per litre for Lagos filling station before February?",
  "gdp-q4": "Nigeria economy go grow pass 4% for di last quarter of 2026?",
  "starlink-price": "Starlink go reduce kit price for Naija before March?",
  "flutterwave-ipo": "Flutterwave go name date for im stock market listing before July?",
};

export const pcmGists: Record<string, Pick<Gist, "hook" | "yes" | "no">> = {
  "naira-1450": {
    hook: "Naira just remain ₦12 to the line, and for December everybody dey find dollar.",
    yes: ["CBN dey sell dollar make naira steady.", "Money from abroad dey increase for holiday as people dey send home."],
    no: ["Import bills and school fees abroad dey pull dollar comot for December.", "₦12 no small to cover inside two weeks."],
  },
  "arsenal-mufc": {
    hook: "Arsenal dey house, United dey come. Every viewing centre for Surulere don already call am.",
    yes: ["Arsenal dey play for house, the whole Emirates dey behind them.", "United go need to attack, and that one go open space."],
    no: ["Big match dey tight, and draw na No.", "United like to scatter Arsenal party pass anything."],
  },
  "btc-6pm": {
    hook: "Bitcoin dey small above the 5 PM price. One sharp candle fit wipe am.",
    yes: ["E dey above the 5 PM price right now.", "This hour, e don dey climb small small."],
    no: ["$100 na nothing for Bitcoin; one wick fit clear am.", "If e equal by 6 PM, na No."],
  },
  "btc-120k": {
    hook: "$7,095 remain and two weeks dey. Bitcoin don move reach that in one day before.",
    yes: ["6% move inside two weeks na normal thing for Bitcoin.", "End-of-year rally don happen before."],
    no: ["E must trade pass $120,000 for Coinbase, no be just near am.", "Holiday trading dey thin, rally fit stop."],
  },
  "detty-december": {
    hook: "Two Lagos stadium shows don sold out. One more and na Yes.",
    yes: ["December na peak season, every flight wey dey come home don full.", "Big artists dey keep their Lagos date for the last week of the year."],
    no: ["E go count only if the promoter or ticket people announce say e sold out.", "If shows clash, the same crowd go divide."],
  },
  "petrol-1100": {
    hook: "Lagos pump dey ₦1,045. January go push am pass ₦1,100?",
    yes: ["Holiday travel dey push demand up.", "Any small fall for naira go show for pump."],
    no: ["Local refinery don add supply this year.", "₦55 inside one month na big jump."],
  },
  "grammy-ng": {
    hook: "Four Naija artists dey the nominations. Na only one need to win.",
    yes: ["Four chances, and Naija artists don win Grammy before.", "Afrobeats never big reach like this for abroad."],
    no: ["South Africa and Ghana nominees strong this year.", "Most nominees dey go home with nothing."],
  },
  "inflation-15": {
    hook: "Inflation na 18.2% last time. E need drop pass three points for one report.",
    yes: ["The new base year don pull the number down before.", "Food price dey cool down after harvest."],
    no: ["Three points for one month na serious drop.", "December spending dey push price up."],
  },
  "fintech-100m": {
    hook: "The biggest money wey Naija fintech raise this year na $62M. Person need almost double am.",
    yes: ["Big funding dey land for the first quarter.", "Big fintechs need fresh money to grow."],
    no: ["$100M funding no common for African startups.", "E must be one round, public, and two news outlets must confirm am."],
  },
  "nye-rain": {
    hook: "Na harmattan time. Rain for New Year's Eve go shock person, no be forecast.",
    yes: ["Lagos don see rain for December before.", "Na only 0.1 mm for Ikeja e need."],
    no: ["Dry season don set well well.", "Harmattan haze mean say rain no dey come."],
  },
  "election-2027": {
    hook: "Na di first market on 2027. Coalition still dey form, and price dey move anytime person decamp.",
    yes: ["APC get di presidency and di most governors.", "For Naija, e hard to remove person wey dey power once di machine don start."],
    no: ["Opposition dey try stand behind one ticket for di first time since 2015.", "Cost of living na di loudest matter, and e dey land on whoever dey power."],
  },
  "grid-jan": {
    hook: "Grid don fall pass once this year. January dey ask whether e fit hold for one full month.",
    yes: ["When gas supply drop, collapse dey follow each other.", "Harmattan dust and low water dey stress di hydro plants."],
    no: ["TCN talk say new reserves don dey ground.", "One full month without collapse don happen before."],
  },
  "cbn-mpc": {
    hook: "CBN get four way to go. Crowd dey lean to hold, and bond market don dey price cut small small.",
    yes: ["Inflation still high pass where CBN wan am.", "If dem hold, naira go get chance to settle."],
    no: ["Inflation don dey fall for months, so space dey to cut.", "Business people dey shout for cheaper loan."],
  },
  "naira-jan29": {
    hook: "No be only above or below. Pick di range wey you think naira go land for 29 January.",
    yes: ["Naira don stay between ₦1,450 and ₦1,500 for most of dis quarter.", "Dollar demand dey cool for January after holiday."],
    no: ["One oil price shock fit move di rate one full range.", "School fees abroad dey pay for January, and e dey pull dollar comot."],
  },
  "album-2027": {
    hook: "Five artists, all of dem don overdue. Whoever drop first go own di first quarter of 2027.",
    yes: ["Wizkid don dey tease new music since December.", "January drop don work for am before."],
    no: ["Labels like wait make festive noise calm down.", "Any of di other four fit surprise-drop on Friday."],
  },
  "afcon-2027": {
    hook: "AFCON dey go East Africa for 2027. Morocco dey lead di crowd, Super Eagles dey third.",
    yes: ["Morocco get di deepest squad for Africa.", "Dem don be di most steady team for Africa for four years."],
    no: ["AFCON favourites don dey go home early since.", "East Africa weather and pitch go be new thing for most top teams."],
  },
  "epl-2027": {
    hook: "Five clubs, one title. Arsenal dey lead di crowd for halfway.",
    yes: ["Arsenal get di best defence for di league.", "Dem don dey top for most of di season."],
    no: ["City don win am from behind before.", "Long injury list for spring fit scatter title race."],
  },
  "lagos-heat": {
    hook: "New Year's Day for Lagos dey usually hot and hazy. Di question na how hot.",
    yes: ["Last week, di high don dey between 32 and 34°C.", "Clear harmattan afternoon dey push di high up."],
    no: ["Thick harmattan haze fit hold di high down.", "Breeze from di sea fit remove one or two degree."],
  },
  "osimhen-goal": {
    hook: "Osimhen don score for three out of im last five. One match, one question.",
    yes: ["Na him dey take penalty.", "Galatasaray dey create chance pass everybody for di league."],
    no: ["Even striker wey dey form dey get quiet day.", "If dem rest am or comot am early, na No."],
  },
  "mtn-data": {
    hook: "Telcos increase price last year. Question na whether MTN go do am again before March.",
    yes: ["Running cost dey rise with diesel and dollar.", "Regulator don allow increase before."],
    no: ["Di last increase cause wahala for public.", "Regulator talk say di next one must get approval first."],
  },
  "eth-5k": {
    hook: "Ethereum need like 27% inside six weeks. E don do am before, but e no dey happen often.",
    yes: ["When market dey go up, ETH dey move fast pass Bitcoin.", "New fund money don dey enter dis month."],
    no: ["$5,000 go be new all-time high.", "Six weeks short for dis kind big move."],
  },
  "usdt-1500": {
    hook: "P2P rate dey usually high small pass di official one. ₦32 more and e don cross di line.",
    yes: ["P2P demand dey jump when people dey pay for things abroad.", "Gap with official rate dey widen for busy months."],
    no: ["Official rate don steady, and P2P dey usually follow am.", "January quiet pass December."],
  },
  "third-mainland": {
    hook: "Repair don close one side before. Full closure no dey happen often, and everybody for Island go feel am.",
    yes: ["Inspection talk say some joints need work.", "Traffic for January low pass di rest of di year."],
    no: ["Full closure dey usually happen weekend by weekend, one side at a time.", "Lagos dey give notice weeks before, and nothing don come yet."],
  },
  "blue-line-nye": {
    hook: "Blue Line dey normally stop before 10 PM. New Year's Eve na di night wey people go wan ride am late pass.",
    yes: ["LAMATA don run late before for big events.", "Crowd wey dey go Island strong reason."],
    no: ["Late service need extra staff and security for holiday.", "Dem never announce anything."],
  },
  "davido-wizkid": {
    hook: "Fans don wait for dis one for years. One post from any side dey move di price.",
    yes: ["Dem don dey show face together more dis year.", "Joint song go be di biggest release of di year."],
    no: ["Both camps don talk no before.", "Six months no long for label time."],
  },
  "nollywood-1bn": {
    hook: "Festive season na Nollywood biggest box office time. ₦1 billion na di number wey everybody want.",
    yes: ["Di top film don pass ₦640 million.", "January holiday dey keep cinema full."],
    no: ["Money dey usually slow after di first three weeks.", "Di last ₦360 million na di hardest part."],
  },
  "dangote-900": {
    hook: "Petrol dey around ₦1,045 for Lagos. To reach under ₦900, refinery go need cut am well well.",
    yes: ["Local refining don bring price down dis year.", "Price war between importers and refinery fit happen."],
    no: ["₦145 na big drop inside six weeks.", "Crude price and naira must both gree."],
  },
  "gdp-q4": {
    hook: "Growth na 3.9% for last quarter. Question na whether di year go end above 4%.",
    yes: ["Oil production increase for di last quarter.", "Festive spending dey push trade and services."],
    no: ["High price don hold wetin families dey spend.", "Dem dey revise first figures later, but na only di first one count here."],
  },
  "starlink-price": {
    hook: "Starlink don change im Naija price before. If kit price reduce, plenty new people go join.",
    yes: ["Starlink don reduce kit price for other African countries.", "More competitors dey come."],
    no: ["Di last change for Naija na increase.", "Promo code no count, na only real price cut."],
  },
  "flutterwave-ipo": {
    hook: "Flutterwave don dey talk about listing for years. Dis market dey ask for real date, no be more talk.",
    yes: ["Di company talk say e dey prepare to list.", "Fintech listing abroad don start again."],
    no: ["To name date na big step, and market no too steady.", "No filing yet."],
  },
};
