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
  title: "Frontify — Brand intelligence for the AI era",
  description:
    "Where your guidelines, assets, and brand knowledge live. Structured for humans, readable by AI.",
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
      <body className="bg-[#f0f0eb] text-[#111110] font-sans selection:bg-[#b60ae3]/20 selection:text-[#111110]">
        {children}
      </body>
    </html>
  );
}
