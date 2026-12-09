import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/components/AppProviders";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Sujith Mudakala | Candidate Information Report — Big Data & Credit Analytics",
  description:
    "Interactive Credit Bureau Information Report (CIR) portfolio for Sujith Mudakala, Data Analyst (Big Data) at TransUnion CIBIL specializing in Spark SQL on Hadoop, Python Excel automation, MFI & Consumer Insurance analytics.",
  keywords: [
    "Sujith Mudakala",
    "Big Data Analyst",
    "Credit Bureau Analytics",
    "Spark SQL",
    "Hadoop",
    "Python Excel Automation",
    "openpyxl",
    "pywin32",
    "Microfinance MFI Analytics",
    "Consumer Insurance MIS",
    "TransUnion CIBIL",
    "DataOps",
  ],
  authors: [{ name: "Sujith Mudakala" }],
  openGraph: {
    title:
      "Sujith Mudakala | Candidate Information Report (CIR) — Big Data & Credit Analytics",
    description:
      "Explore Sujith Mudakala's interactive Credit Bureau style portfolio: 885/900 Analytics Profile Score, 20M+ loan record Spark SQL scale, Python Excel automation, TruCortex & TruZero architectures.",
    type: "website",
    locale: "en_IN",
    siteName: "Sujith Mudakala // CIR-SM-2026",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sujith Mudakala | Credit Bureau Style Analytics Portfolio",
    description:
      "Data Analyst (Big Data) | SQL & Spark SQL | Python Excel Automation | MFI & Consumer Insurance Analytics.",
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
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bureau-grid-bg min-h-screen font-sans antialiased transition-colors duration-300 selection:bg-bureau-cyan/25 selection:text-bureau-navy dark:selection:text-cyan-200">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
