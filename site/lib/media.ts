// Round 3: every market gets a picture and a mark.
// Photos: Unsplash (Unsplash License, free to use, no permission needed), chosen for Lagos where one exists.
// process/photos/build_photos.py crops them and gives all of them one grade (the Night Danfo grade).
// Marks: the Bitcoin logo (public domain, via Simple Icons), the Nigerian flag, and kit-colour
// badges for the clubs. Club crests are trademarks, so Aktiv! names the clubs in their colours instead.

export type Mark =
  | { kind: "btc" }
  | { kind: "flag" }
  | { kind: "kits"; home: Kit; away: Kit }
  | { kind: "photo" };

export type Kit = { abbr: string; bg: string; fg: string; ring: string };

export type Media = {
  img: string;   // 16:10, 1600px wide
  thumb: string; // 1:1, 240px
  pos?: string;  // object-position for tight crops
  alt: string;
  mark: Mark;
  credit: string; // Unsplash photo page
};

const photo = (id: string) => ({ img: `/img/m/${id}.jpg`, thumb: `/img/m/${id}-sq.jpg` });

export const media: Record<string, Media> = {
  "naira-1450": {
    ...photo("naira-1450"), alt: "A hand fanning out ₦1,000 notes", mark: { kind: "flag" },
    credit: "https://unsplash.com/photos/C8N-j4ZmZBU",
  },
  "arsenal-mufc": {
    ...photo("arsenal-mufc"), alt: "A packed football stadium under floodlights", pos: "50% 60%",
    mark: {
      kind: "kits",
      home: { abbr: "ARS", bg: "#DB0007", fg: "#FFFFFF", ring: "#FFFFFF" },
      away: { abbr: "MUN", bg: "#1B1B1B", fg: "#FBE122", ring: "#DA291C" },
    },
    credit: "https://unsplash.com/s/photos/football-stadium-night",
  },
  "btc-6pm": {
    ...photo("btc-6pm"), alt: "A man reading his phone in the dark", mark: { kind: "btc" },
    credit: "https://unsplash.com/s/photos/african-man-phone-night",
  },
  "btc-120k": {
    ...photo("btc-120k"), alt: "A gold Bitcoin coin on gold nuggets", mark: { kind: "btc" },
    credit: "https://unsplash.com/s/photos/bitcoin",
  },
  "detty-december": {
    ...photo("detty-december"), alt: "A packed December party, friends singing along", mark: { kind: "photo" },
    credit: "https://unsplash.com/photos/b7IkZFcCRDI",
  },
  "petrol-1100": {
    ...photo("petrol-1100"), alt: "A fuel attendant at a pump in Lagos", mark: { kind: "flag" },
    credit: "https://unsplash.com/photos/xoevEGNeykc",
  },
  "grammy-ng": {
    ...photo("grammy-ng"), alt: "A Nigerian singer mid-song on a dark stage", mark: { kind: "photo" },
    credit: "https://unsplash.com/photos/zndslHAXhAw",
  },
  "inflation-15": {
    ...photo("inflation-15"), alt: "Tomatoes piled high at a Lagos market stall", mark: { kind: "flag" },
    credit: "https://unsplash.com/photos/cnVn4Gg4b00",
  },
  "fintech-100m": {
    ...photo("fintech-100m"), alt: "The Lekki-Ikoyi link bridge lit up at night", mark: { kind: "photo" },
    credit: "https://unsplash.com/photos/Ww2j734hEcA",
  },
  "nye-rain": {
    ...photo("nye-rain"), alt: "Rain on a window, a yellow Danfo bus blurred behind it", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/lagos-rain",
  },
  "election-2027": {
    ...photo("election-2027"), alt: "Supporters waving the Nigerian flag on a Lagos street", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/nigeria-election",
  },
  "grid-jan": {
    ...photo("grid-jan"), alt: "Power lines against an orange sunset", mark: { kind: "photo" },
    credit: "https://unsplash.com/photos/silhouette-of-electric-post-during-sunset",
  },
  "cbn-mpc": {
    ...photo("cbn-mpc"), alt: "Nigerian flags outside a glass office tower in Abuja", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/central-bank-of-nigeria",
  },
  "naira-jan29": {
    ...photo("naira-jan29"), alt: "A close-up of a dollar bill in warm light", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/us-dollar-bills",
  },
  "album-2027": {
    ...photo("album-2027"), alt: "A crowd facing a bright concert stage", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/afrobeats-concert",
  },
  "afcon-2027": {
    ...photo("afcon-2027"), alt: "Football fans in a stand, flags and painted faces", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/african-football-fans",
  },
  "epl-2027": {
    ...photo("epl-2027"), alt: "A football at a player's feet on a green pitch", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/football-striker",
  },
  "lagos-heat": {
    ...photo("lagos-heat"), alt: "Sunset over Lagos rooftops", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/lagos-skyline",
  },
  "osimhen-goal": {
    ...photo("osimhen-goal"), alt: "A footballer heading the ball against a sunset", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/football-striker",
  },
  "mtn-data": {
    ...photo("mtn-data"), alt: "A telecom mast with red lights at night", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/cell-tower-night",
  },
  "eth-5k": {
    ...photo("eth-5k"), alt: "A gold Ethereum coin on a circuit board", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/ethereum",
  },
  "usdt-1500": {
    ...photo("usdt-1500"), alt: "Hands holding a phone with a trading chart, laptop behind", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/crypto-trading-phone",
  },
  "third-mainland": {
    ...photo("third-mainland"), alt: "Traffic on Third Mainland Bridge, Lagos skyline behind", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/lagos-road",
  },
  "blue-line-nye": {
    ...photo("blue-line-nye"), alt: "A train moving past an empty platform at night", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/train-station-night",
  },
  "davido-wizkid": {
    ...photo("davido-wizkid"), alt: "Hands up in a crowd under purple stage lights", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/afrobeats-concert",
  },
  "nollywood-1bn": {
    ...photo("nollywood-1bn"), alt: "A full cinema in the dark, the screen glowing", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/cinema-audience",
  },
  "dangote-900": {
    ...photo("dangote-900"), alt: "An oil refinery lit up at night", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/oil-refinery-night",
  },
  "gdp-q4": {
    ...photo("gdp-q4"), alt: "A Lagos expressway from above", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/lagos-road",
  },
  "starlink-price": {
    ...photo("starlink-price"), alt: "A satellite dish against a night sky", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/satellite-dish-night",
  },
  "flutterwave-ipo": {
    ...photo("flutterwave-ipo"), alt: "A trading screen full of charts", mark: { kind: "photo" },
    credit: "https://unsplash.com/s/photos/stock-market-screen",
  },
  "naira-dec12": {
    ...photo("naira-dec12"), alt: "₦1,000 notes on a dark table", mark: { kind: "flag" },
    credit: "https://unsplash.com/photos/AKMdNK0nT0A",
  },
};

export const danfoPhoto = {
  img: "/img/m/danfo.jpg",
  alt: "Lagos traffic from above, packed with yellow Danfo buses",
  credit: "https://unsplash.com/photos/cFT_Xq4XyA0",
};
