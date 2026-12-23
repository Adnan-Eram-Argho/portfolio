import type { Metadata } from "next";
import { Anek_Bangla, Anek_Latin } from "next/font/google";
import "./globals.css";
import { THEME_KEY } from "@/lib/theme";
import { Toaster } from "@/components/ui/sonner";

// One type family across both scripts, so mixed বাংলা/English lines sit together.
const anekLatin = Anek_Latin({ variable: "--font-anek-latin", subsets: ["latin"], display: "swap" });
const anekBangla = Anek_Bangla({ variable: "--font-anek-bangla", subsets: ["bengali"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://adnan-eram-argho.github.io/portfolio/"),
  title: "Adnan Eram Argho — Full-Stack Developer · Agricultural AI · Data Science",
  description:
    "Self-taught full-stack developer from Bangladesh. Building real products & AI tools for Bangladeshi farmers and students — React, Next.js, Python, Agricultural AI.",
  keywords: [
    "Adnan Eram Argho",
    "Full-Stack Developer",
    "Bangladesh",
    "Agricultural AI",
    "Data Science",
    "MERN",
    "Next.js",
    "React",
    "Portfolio",
  ],
  authors: [{ name: "Adnan Eram Argho" }],
  openGraph: {
    title: "Adnan Eram Argho — Full-Stack Developer",
    description:
      "Self-taught full-stack developer from Bangladesh · Agricultural AI · Data Science",
    url: "https://adnan-eram-argho.github.io/portfolio/",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body
        className={`${anekLatin.variable} ${anekBangla.variable} antialiased`}
      >
        {/* Before first paint, so a saved night theme never flashes white */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch{}`,
          }}
        />
        {children}
        <Toaster theme="light" position="bottom-right" richColors />
      </body>
    </html>
  );
}
