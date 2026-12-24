import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { GlobalShell } from "@/components/GlobalShell";
import { PROFILE } from "@/data/portfolio";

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

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://pranavkharad.dev"
  ),
  title: {
    default: `${PROFILE.name} — ${PROFILE.shortRole} & Software Engineer`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Personal developer portfolio of Pranav Kharad — Final-Year B.Tech CSE student specializing in AI/ML, NLP, computer vision, Python backends, and full-stack software engineering.",
  keywords: [
    "Pranav Kharad",
    "AI/ML Developer",
    "Python Developer",
    "Data Science",
    "Software Engineer",
    "Portfolio",
    "AttendAI",
    "AI Resume ATS Scorer",
    "AI Gym Coach",
    "MIT ADT University",
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.contact.github }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: `${PROFILE.name} Portfolio`,
    title: `${PROFILE.name} — Building intelligent solutions through AI, Data and Code.`,
    description:
      "Explore deployed AI/ML applications, computer vision systems, NLP pipelines, technical skills, and verified credentials of Pranav Kharad.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — AI/ML Developer & Software Engineer`,
    description:
      "Building intelligent solutions through AI, Data and Code. Explore live AI projects, architecture case studies, and interactive tools.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} dark`}
    >
      <body className="min-h-screen bg-black text-[#F5F5F7] font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <GlobalShell>{children}</GlobalShell>
      </body>
    </html>
  );
}
