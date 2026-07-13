import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/theme/ThemeProvider";
import { MotionProvider } from "./components/motion/MotionProvider";
import { ScrollProgress } from "./components/motion/ScrollProgress";
import { CustomCursor } from "./components/motion/CustomCursor";
import { BootSequence } from "./components/boot/BootSequence";
import { bootInitScript } from "./components/boot/bootInitScript";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://surtocriativo.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Surto Criativo — Software de alto impacto",
    template: "%s — Surto Criativo",
  },
  description:
    "Projetamos, desenvolvemos e escalamos produtos digitais utilizando engenharia de software moderna. Discovery, engenharia, cloud, dados e IA.",
  keywords: [
    "engenharia de software",
    "desenvolvimento de produtos digitais",
    "cloud",
    "devops",
    "APIs",
    "dashboards",
    "IA",
    "Surto Criativo",
  ],
  authors: [{ name: "Surto Criativo" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Surto Criativo",
    title: "Surto Criativo — Software de alto impacto",
    description:
      "Projetamos, desenvolvemos e escalamos produtos digitais utilizando engenharia de software moderna.",
    images: [
      {
        url: "/hero.webp",
        width: 1672,
        height: 941,
        alt: "Surto Criativo — engenharia de software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Surto Criativo — Software de alto impacto",
    description:
      "Projetamos, desenvolvemos e escalamos produtos digitais utilizando engenharia de software moderna.",
    images: ["/hero.webp"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafbfc" },
  ],
  colorScheme: "dark light",
};

// Anti-FOUC: aplica o tema salvo antes da hidratação, evitando flash.
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var theme = stored === "light" || stored === "dark" ? stored : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: bootInitScript }} />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <BootSequence />
        <ThemeProvider>
          <MotionProvider>
            <ScrollProgress />
            <CustomCursor />
            {children}
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
