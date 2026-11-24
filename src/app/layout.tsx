import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ConvexClientProvider } from "@/components/providers/ConvexClientProvider";

export const metadata: Metadata = {
  title: "Syvon — Custom Software, Websites & Automations",
  description:
    "We build custom software, web platforms, and automated business workflows—with or without AI. Backed by Syvon Technologies Pvt Ltd.",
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
        <ConvexClientProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
