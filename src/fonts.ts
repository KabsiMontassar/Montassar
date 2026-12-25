import localFont from "next/font/local";

export const clash = localFont({
  variable: "--font-clash",
  src: [
    { path: "./fonts/ClashDisplay-Extralight.otf", weight: "200" },
    { path: "./fonts/ClashDisplay-Light.otf", weight: "300" },
    { path: "./fonts/ClashDisplay-Regular.otf", weight: "400" },
    { path: "./fonts/ClashDisplay-Medium.otf", weight: "500" },
    { path: "./fonts/ClashDisplay-Semibold.otf", weight: "600" },
    { path: "./fonts/ClashDisplay-Bold.otf", weight: "700" },
  ],
});

export const priestacy = localFont({
  variable: "--font-signature",
  src: "./fonts/Priestacy.otf",
  preload: false,
});
