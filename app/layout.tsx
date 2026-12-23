import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const palatino = localFont({
  src: [
    {
      path: "../public/fonts/Palatino Linotype Regular/Palatino Linotype Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-palatino",
  display: "swap",
});

const verdana = localFont({
  src: [
    {
      path: "../public/fonts/verdana-font-family/verdana.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/verdana-font-family/verdana-bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/verdana-font-family/verdana-bold-italic.ttf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-verdana",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NaijaVote — Vote wisely for a better Nigeria",
  description:
    "Where candidate records, manifestos, and PVC guides live. Built for Nigerians, clear on facts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${palatino.variable} ${verdana.variable} antialiased`}
    >
      <body className="bg-[#f0f0eb] text-[#111110] font-sans selection:bg-[#008751]/20 selection:text-[#111110]">
        {children}
      </body>
    </html>
  );
}
