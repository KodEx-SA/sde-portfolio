import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { TooltipProvider } from "@/components/ui/tooltip"
import Header from "./sections/Header"
import Analytics from "@/components/Analytics"
import BootScreen from "@/components/BootScreen"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ashleydevhub.vercel.app'),
  title: "Ashley Koketso Motsie | Software Developer & AI Engineer",
  description: "Ashley Koketso Motsie is a software developer and AI engineer from Rustenburg, South Africa, working across web development, AI integration, computer vision and IT support.",
  openGraph: {
    title: "Ashley Koketso Motsie | Software Developer & AI Engineer",
    description: "Software Developer | AI Engineer | IT Technician based in South Africa.",
    url: "https://ashleydevhub.vercel.app",
    siteName: "Ashley Motsie Portfolio",
    images: [{ url: "/og-preview.png.jpeg" }],
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="hud-body min-h-full flex flex-col bg-[#04070d] text-white">
        <TooltipProvider>
          <BootScreen />
          <Analytics />
          <Header />
          {children}
        </TooltipProvider>
      </body>
    </html>
  )
}
