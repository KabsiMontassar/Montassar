import localFont from "next/font/local";

export const clash = localFont({
  variable: "--font-clash",
  src: [
    { path: "./fonts/ClashDisplay-Regular.otf", weight: "400" },
    { path: "./fonts/ClashDisplay-Medium.otf", weight: "500" },
    { path: "./fonts/ClashDisplay-Semibold.otf", weight: "600" },
  ],
});
