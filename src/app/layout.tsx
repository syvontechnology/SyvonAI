import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ConvexClientProvider } from "@/components/providers/ConvexClientProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://ai.syvontechnology.com"),
  title: "Syvon AI — Custom Software, Websites & Automations",
  description:
    "Custom software, web platforms, hotel & restaurant order systems, inventory trackers, and AI business automations—backed by Syvon Technologies Pvt Ltd.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Syvon AI — Custom Software, Websites & Automations",
    description:
      "We build practical software, web apps, and automated workflows—with or without AI. A venture of Syvon Technologies Pvt Ltd.",
    url: "https://ai.syvontechnology.com",
    siteName: "Syvon AI",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Syvon AI — Custom Software, Websites & Automations",
    description:
      "Custom software, web apps, and AI automations for businesses. Operated by Syvon Technologies Pvt Ltd.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ai.syvontechnology.com/#organization",
      name: "Syvon AI",
      url: "https://ai.syvontechnology.com",
      logo: "https://ai.syvontechnology.com/syvon-logo.png",
      email: "ceo@syvontechnology.com",
      parentOrganization: {
        "@type": "Organization",
        name: "Syvon Technologies Pvt Ltd",
        url: "https://syvontechnology.com",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://ai.syvontechnology.com/#website",
      url: "https://ai.syvontechnology.com",
      name: "Syvon AI",
      publisher: {
        "@id": "https://ai.syvontechnology.com/#organization",
      },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#030712",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#030712] text-slate-100 antialiased selection:bg-white selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ConvexClientProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
