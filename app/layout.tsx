import type { Metadata, Viewport } from "next";
import { Abril_Fatface, Josefin_Sans } from "next/font/google";
import "./globals.css";

const abril = Abril_Fatface({
  variable: "--font-abril",
  subsets: ["latin"],
  weight: "400",
});

const josefin = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const TITLE = "Merry Christmas — A Retro E-Card";
const DESCRIPTION =
  "Make a playful retro Christmas e-card with your name on it, then share the link with the people you love.";

export const metadata: Metadata = {
  metadataBase: process.env.APP_BASE_URL
    ? new URL(process.env.APP_BASE_URL)
    : undefined,
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Merry Christmas E-Card",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FBEEE0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${abril.variable} ${josefin.variable} h-full antialiased`}
    >
      <body className="bg-retro-cream text-retro-ink flex min-h-full flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
