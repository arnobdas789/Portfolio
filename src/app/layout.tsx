import type { Metadata } from "next";
import { Inter, Space_Grotesk, Fira_Code } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NeuralBackground from "@/components/NeuralBackground";
import ScrollProgress from "@/components/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arnob Das | AI & Machine Learning Researcher",
  description: "Portfolio of Arnob Das, AI & Machine Learning Researcher specializing in Behavioral AI, Deep Reinforcement Learning (BARL Framework), FinTech Intelligence, and Sustainable Systems.",
  keywords: [
    "Arnob Das",
    "AI Researcher",
    "Machine Learning",
    "Behavioral AI",
    "Reinforcement Learning",
    "BARL Framework",
    "Churnomics",
    "FinTech Intelligence",
    "North East University Bangladesh"
  ],
  authors: [{ name: "Arnob Das", url: "https://github.com/arnobdas789" }],
  openGraph: {
    title: "Arnob Das | AI & Machine Learning Researcher",
    description: "Building reliable AI systems, Behavioral AI, FinTech Intelligence, Network Intelligence.",
    url: "https://arnobdas.dev",
    siteName: "Arnob Das Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arnob Das | AI & Machine Learning Researcher",
    description: "Building reliable AI systems, Behavioral AI, FinTech Intelligence, Network Intelligence.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Arnob Das",
    jobTitle: "AI & Machine Learning Researcher",
    affiliation: {
      "@type": "EducationalOrganization",
      name: "North East University Bangladesh"
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Reinforcement Learning",
      "Behavioral AI",
      "Predictive Analytics",
      "Network Routing"
    ],
    sameAs: [
      "https://orcid.org/0009-0007-7948-1386",
      "https://linkedin.com/in/arnobdas789",
      "https://github.com/arnobdas789"
    ]
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${firaCode.variable} scroll-smooth dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#030712] text-gray-100 selection:bg-purple-500/30 selection:text-purple-200">
        <ScrollProgress />
        <NeuralBackground />
        <Navbar />
        <main className="flex-grow z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
