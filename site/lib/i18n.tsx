"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { pcmQuestions } from "./pcm-content";

/**
 * English and Nigerian Pidgin.
 *
 * The English string is the key, so the code reads naturally (`t("Call it")`) and anything missing a
 * Pidgin line falls back to English instead of breaking. Placeholders use {braces}. Account, KYC and
 * settlement rules stay in English on purpose: legal wording has to be exact, and the official sources
 * publish in English. tests/i18n.test.ts checks every Pidgin line keeps its placeholders.
 */
export type Lang = "en" | "pcm";

export const pcm: Record<string, string> = {
  // chrome
  "Markets": "Markets",
  "Search": "Search",
  "Portfolio": "Your calls",
  "Sign in": "Sign in",
  "Wallet": "Wallet",
  "English": "English",
  "Pidgin": "Pidgin",
  "Read in Pidgin": "Read am for Pidgin",
  "Read in English": "Read am for English",
  "Demo. Every market, price and balance here is made up, and no real money moves. 18+ only. Aktiv! is a design prototype by Tekkarashi.":
    "Na demo. Every market, price and balance here na make-up, and no real money dey move. Na only 18+. Aktiv! na design prototype by Tekkarashi.",
  "See how it was made": "See how we take make am",
  "Reset the demo": "Start the demo again",

  // discover
  "Call it before the headline.": "Call am before e reach news.",
  "Yes-or-no questions about Nigeria. A share costs ₦1 to ₦99 and pays ₦100 if you're right.":
    "Yes or No questions about Naija. One share na ₦1 to ₦99, and e go pay ₦100 if you call am correct.",
  "Closing soon": "E don near to close",
  "The big number is the chance of yes. It moves as people trade.": "The big number na the chance say na Yes. E dey move as people dey trade.",
  "All markets": "All markets",
  "Search markets": "Find market",
  "Show all markets": "Show all markets",
  "Nothing matches “{q}”.": "Nothing match “{q}”.",
  "No {cat} markets are open right now.": "No {cat} market dey open now.",
  "chance": "chance",
  "of yes": "say na Yes",
  "{v} traded": "{v} don trade",
  "closes {d}": "go close {d}",
  "Live, hourly": "Live, every hour",
  "{i} of {n}": "{i} of {n}",
  "Previous market": "Market wey pass",
  "Next market": "Next market",

  // the line
  "Yes if {wins} {line}": "Yes if e {wins} {line}",
  "below": "go below",
  "above": "go pass",
  "{amount} to go": "{amount} remain",
  "{amount} past the line": "{amount} don pass the line",
  "Now": "Now",
  "Official rate now": "Official rate now",
  "Lagos pump price": "Lagos pump price",
  "Last reported": "Last one wey dem report",
  "Bitcoin now": "Bitcoin now",
  "Biggest round this year": "Biggest money wey dem raise this year",
  "CBN close, 12 Dec": "CBN close, 12 Dec",
  "Yes if above 5 PM": "Yes if e pass 5 PM",
  "above the line": "pass the line",
  "below the line": "below the line",
  "Kicks off": "Ball go start",
  "Yes if {home} win": "Yes if {home} win",
  "A draw is No. Settles at the final whistle.": "Draw na No. E go settle for final whistle.",
  "Yes if {n} sell out": "Yes if {n} sell out",
  "Sold out": "Don sold out",
  "Yes at {n}": "Yes for {n}",
  "{n} to go": "{n} remain",
  "Past the line": "E don pass the line",
  "stadium shows sold out": "stadium shows don sold out",
  "Nigerian acts nominated": "Naija artists wey dem nominate",
  "Yes if any one wins": "Yes if any one win",
  "Winners named Feb 7": "Dem go call winners Feb 7",
  "Now: {t}": "Now: {t}",
  "Dry season": "Dry season",
  "Yes if any rain": "Yes if rain fall at all",
  "0.1 mm at Ikeja is enough": "Small 0.1 mm for Ikeja don do",

  // market page
  "Closes {d}": "E go close {d}",
  "No: {p}": "No: {p}",
  "Here's the gist": "Hear the gist",
  "Why people say": "Why people dey talk",
  "Fresh off the news": "Wetin news dey talk",
  "Live": "Live",
  "No fresh headlines right now. The cases above still stand.": "No fresh news now. The talk wey dey up still stand.",
  "On Aktiv! this hour": "For Aktiv! this hour",
  "{n} calls": "{n} calls",
  "{p}% bought Yes": "{p}% buy Yes",
  "Biggest: {amount} on {side}": "Biggest: {amount} for {side}",
  "Context, not advice.": "Na gist, no be advice.",
  "Headlines are real and live (Google News).": "The news headlines na real and live (Google News).",
  "Aktiv!'s markets, prices and activity are demo data.": "Aktiv! markets, prices and activity na demo data.",
  "Chance of yes over time": "Chance say na Yes, over time",
  "Last 60 trades": "Last 60 trades",
  "Traded": "Don trade",
  "People with a view": "People wey get mind",
  "Spread": "Spread",
  "Moves ₦1 per": "₦1 move for every",
  "How this settles": "How e go settle",
  "Trading closes": "Trading go close",
  "The source is read": "Dem go check the source",
  "Shares pay out": "Shares go pay",
  "Winning shares pay ₦100 each, straight to your wallet.": "Every winning share go pay ₦100, straight enter your wallet.",
  "Latest calls": "Latest calls",
  "Demo activity": "Demo activity",
  "bought": "buy",
  "just now": "just now",
  "{m} min ago": "{m} min ago",
  "What you're buying": "Wetin you dey buy",
  "One share pays": "One share go pay",
  "₦100 if right, ₦0 if wrong": "₦100 if you correct, ₦0 if you miss",
  "The price is the chance.": "The price na the chance.",
  "Yes at ₦{yes} means people think it's about {p}% likely.": "Yes for ₦{yes} mean say people reason am like {p}% chance.",
  "Yes + No = ₦{sum}.": "Yes + No = ₦{sum}.",
  "₦{spread} over ₦100 pays the market maker who keeps a price on offer. Sell any time before it closes.":
    "The extra ₦{spread} na for the market maker wey dey keep price ready. You fit sell anytime before e close.",
  "More to call": "More to call",
  "Rules stay in English: it's the official wording.": "The rules dey for English: na the official wording.",

  // ticket
  "Call it": "Call am",
  "You put in": "Wetin you put",
  "Quick amounts": "Quick amount",
  "Wallet {w}": "Wallet {w}",
  "Max": "All of am",
  "Clear amount": "Clear the amount",
  "That's more than your wallet holds. Lower it, or tap Max.": "E pass wetin dey your wallet. Reduce am, or tap All of am.",
  "One order tops out at {max}.": "One order no fit pass {max}.",
  "One share costs {p}. Put in at least that.": "One share na {p}. Put at least that one.",
  "One share costs {p}. You get whole shares only.": "One share na {p}. Na full shares only you go get.",
  "New": "New",
  "5 PM line": "5 PM line",
  "Close": "Close am",
  "If you sell straight back": "If you sell am back sharp sharp",
  "Selling straight back returns {v}: the ₦2 gap between buying and selling is a big part of a cheap share.": "If you sell am back sharp sharp, you go collect {v}: di ₦2 gap between buy and sell na big part of cheap share.",
  "Big for this market: you pay {pct}% over the price shown.": "E big for dis market: you go pay {pct}% pass di price wey you see.",
  "Done": "E don do",
  "+{n} more": "+{n} more",
  "{n} answers. Each pays ₦100 if it happens.": "{n} answers. Each one pay ₦100 if e happen.",
  "{p}% chance": "{p}% chance",
  "Chances add up to 100. The Yes prices add up to ₦{s}: the extra is the ₦1 spread on each answer, the same as on any market.": "Di chances add up to 100. Di Yes prices add up to ₦{s}: di extra na di ₦1 spread for each answer, same as any market.",
  "Answers": "Answers",
  "Each pays ₦100 if it happens": "Each one pay ₦100 if e happen",
  "Most likely of {n} answers": "Na im dey lead out of {n} answers",
  "Chance of {o} over time": "Chance of {o} over time",
  "Your answer": "Your answer",
  "Change": "Change am",
  "Calling {o}": "You dey call {o}",
  "{n} {side} shares on {o} for {cost}. If you're right, they pay {payout}.": "{n} {side} shares on {o} for {cost}. If you correct, dem go pay {payout}.",
  "I called {side} on {o} in “{q}” at a {p}% chance. What's your call?": "I call {side} on {o} for “{q}” for {p}% chance. Wetin be your own?",
  "Why": "Why",
  "might win": "fit win",
  "Why it might not": "Why e fit no happen",
  "Newest first": "Newest first",
  "Takes": "Takes",
  "What people think, and why. Badges come from real positions.": "Wetin people think, and why. Badges come from real positions.",
  "Best case for Yes": "Best case for Yes",
  "Best case for No": "Best case for No",
  "Best case for {o}": "Best case for {o}",
  "Best case against {o}": "Best case against {o}",
  "No one on this side has made the case yet.": "Nobody for dis side don make di case yet.",
  "Your take": "Your take",
  "What's your call, and why?": "Wetin be your call, and why?",
  "No position here yet, so no badge": "You never hold anything here, so no badge",
  "Post": "Post",
  "Links and @handles can't be posted. Say it in your own words.": "You no fit post links or @handles. Talk am with your own mouth.",
  "Give a reason. Takes with one get read.": "Give reason. Takes wey get reason dey get read.",
  "Sign in to post": "Sign in to post",
  "Sort takes": "Sort takes",
  "Top": "Top",
  "Newest": "Newest",
  "Holders only": "Only holders",
  "You": "You",
  "Holds {side}": "Dey hold {side}",
  "Holds {side} on {o}": "Dey hold {side} on {o}",
  "Right {r} of {n}": "Correct {r} out of {n}",
  "Just now": "Just now",
  "Like, {n} likes": "Like, {n} likes",
  "Unlike, {n} likes": "Unlike, {n} likes",
  "No holders have posted here yet.": "No holder don post here yet.",
  "Add your take": "Add your take",
  "{n} takes": "{n} takes",
  "What people are saying": "Wetin people dey talk",
  "The most-liked take on each market": "Di take wey get most likes for each market",
  "Play": "Play",
  "Pause": "Pause",
  "Grid now": "Grid now",
  "Holding": "E dey hold",
  "Yes if it collapses": "Yes if e collapse",
  "TCN confirms every collapse": "TCN dey confirm every collapse",
  "Form": "Form",
  "3 goals in 5": "3 goals for 5",
  "Yes if he scores": "Yes if e score",
  "Settles at the final whistle": "E go settle for final whistle",
  "Data prices": "Data prices",
  "Unchanged": "No change",
  "Yes if any bundle rises": "Yes if any bundle increase",
  "Checked on MTN's tariff page": "We dey check MTN tariff page",
  "Bridge now": "Bridge now",
  "Open both ways": "Open both sides",
  "Yes if fully closed": "Yes if dem close am finish",
  "Both directions, any day in January": "Both sides, any day for January",
  "Service": "Service",
  "Normal hours": "Normal hours",
  "Yes if a train leaves after 10 PM": "Yes if train comot after 10 PM",
  "LAMATA confirms the timetable": "LAMATA dey confirm di timetable",
  "Nothing announced": "Dem never announce anything",
  "Yes if they release one": "Yes if dem release one",
  "Both names on the credits": "Both names must dey di credits",
  "Kit price": "Kit price",
  "Yes if it's cut": "Yes if dem reduce am",
  "Promo codes don't count": "Promo code no count",
  "No date set": "No date yet",
  "Yes if a date is named": "Yes if dem name date",
  "Any stock exchange counts": "Any stock exchange count",
  "ETH now": "ETH now",
  "P2P rate now": "P2P rate now",
  "Top film so far": "Top film so far",
  "Last quarter": "Last quarter",
  "Put in at least {p}": "Put at least {p}",
  "{n} new": "{n} new",
  "Chance of {side}": "Chance say na {side}",
  "If you're right": "If you call am correct",
  "{n} shares × {avg} average": "{n} shares × {avg} average",
  "Stays in your wallet": "E go remain for your wallet",
  "If you're wrong, you get back": "If you miss am, you go collect",
  "This order is big for this market. It moves the price from ₦{a} to ₦{b}, so you pay {pct}% more per share than the price shown.":
    "This order big for this market. E go push the price from ₦{a} reach ₦{b}, so you go pay {pct}% more for each share pass the price wey you see.",
  "Long shot: the market gives this side a {p}% chance. Most of the time it pays nothing.":
    "Long shot: market give this side {p}% chance. Most times, e no go pay anything.",
  "Not enough in your wallet": "Money no reach for your wallet",
  "Buy {n} {side} shares for {cost}": "Buy {n} {side} shares for {cost}",
  "Enter an amount": "Put amount",
  "Sign in to buy": "Sign in make you buy",
  "Sell any time before it closes.": "You fit sell anytime before e close.",
  "You called it": "You don call am",
  "{n} {side} shares for {cost}. If {side} wins, they pay {payout}.": "{n} {side} shares for {cost}. If {side} win, dem go pay {payout}.",
  "See portfolio": "See your calls",
  "Buy more": "Buy more",
  "Share your call": "Show your people",
  "Your side": "Your side",

  // share
  "Share": "Share",
  "Share on WhatsApp": "Share for WhatsApp",
  "Post on X": "Post for X",
  "Save image": "Save the picture",
  "Copy link": "Copy link",
  "Link copied": "Link don copy",
  "I called {side} on “{q}” at a {p}% chance. What's your call?": "I don call {side} for “{q}” as e be {p}% chance. Wetin be your own?",

  // portfolio
  "Your calls": "Your calls",
  "Your calls live here": "Your calls dey here",
  "Sign in to see what you hold, what it's worth right now, and what it pays if you're right.":
    "Sign in make you see wetin you hold, how much e worth now, and wetin e go pay if you correct.",
  "Ready to trade, or move back to Busha": "Ready to trade, or move am back to Busha",
  "Your shares are worth": "Your shares worth",
  "If you sold everything this second": "If you sell everything now now",
  "Up or down on them": "Gain or loss",
  "Against what you paid": "Compare to wetin you pay",
  "A market you're in has settled": "One market wey you dey don settle",
  "See the result": "See the result",
  "Open positions": "Your open calls",
  "at {avg}, now {now}": "for {avg}, now {now}",
  "Sell now for": "Sell now for",
  "{d} vs what you paid": "{d} compare to wetin you pay",
  "If {side} wins": "If {side} win",
  "Sell for {v}": "Sell am for {v}",
  "Sold {n} {side} shares for {v}. It's in your wallet.": "You don sell {n} {side} shares for {v}. E don enter your wallet.",
  "No open positions.": "You never get open call.",
  "Find a market to call": "Find market wey you go call",

  // result
  "Replay": "Play am again",
  "{n} said yes": "{n} talk Yes",
  "{n} said no": "{n} talk No",
  "Each dot is 10 traders.": "Each dot na 10 traders.",
  "The source": "The source",
  "Waiting for 4:00 PM WAT": "We dey wait for 4:00 PM WAT",
  "Reading the CBN closing rate": "We dey read the CBN closing rate",
  "It's a Yes": "Na Yes!",
  "Your {n} Yes shares pay ₦100 each.": "Your {n} Yes shares go pay ₦100 each.",
  "You paid": "You pay",
  "Profit": "Gain",
  "Add {v} to my wallet": "Put {v} for my wallet",
  "In your wallet. Back to portfolio": "E don enter your wallet. Back to your calls",
  "Settled under the published rule. Disputes can be raised for 24 hours.": "We settle am by the rule wey dey public. You fit complain within 24 hours.",
  "settled": "don settle",
};

/** Fill {placeholders}. */
export function fill(s: string, vars?: Record<string, string | number>) {
  return vars ? s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`)) : s;
}

export function translate(lang: Lang, key: string, vars?: Record<string, string | number>) {
  return fill(lang === "pcm" ? pcm[key] ?? key : key, vars);
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (key: string, vars?: Record<string, string | number>) => string };
const LangCtx = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (k, v) => fill(k, v) });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try { if (localStorage.getItem("aktiv-lang") === "pcm") setLangState("pcm"); } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang === "pcm" ? "pcm" : "en"; }, [lang]);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("aktiv-lang", l); } catch {}
  }, []);
  const t = useCallback((key: string, vars?: Record<string, string | number>) => translate(lang, key, vars), [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);

/** A market's question in the reader's language. */
export function question(lang: Lang, m: { id: string; question: string }) {
  return lang === "pcm" ? pcmQuestions[m.id] ?? m.question : m.question;
}
