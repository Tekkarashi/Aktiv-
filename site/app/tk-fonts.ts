import localFont from "next/font/local";

// Tekkarashi's portfolio faces, loaded only on the case-study page so the product never pays for them.
export const cabinet = localFont({ src: "./fonts/CabinetGrotesk-Variable.woff2", variable: "--font-cabinet-grotesk", display: "swap" });
export const switzer = localFont({ src: "./fonts/Switzer-Variable.woff2", variable: "--font-switzer-sans", display: "swap" });
