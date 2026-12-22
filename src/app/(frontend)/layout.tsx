import React from "react"
import type { Metadata } from "next"
import "./styles.css"
import Navigation from "@/components/navigation"
import { Footer } from "@/components/site-ui"
import { company } from "@/lib/company"

const title = company.name
const description =
  "Recycled PP, HDPE and customised polymer solutions for industrial use, based in Ranchi, Jharkhand."
const socialImage = "/materials/hero.svg"

export const metadata: Metadata = {
  metadataBase: new URL(company.site),
  title: { default: title, template: `%s | ${company.name}` },
  description,
  robots: { follow: false, index: false },
  icons: { icon: "/polymer-mark.svg" },
  openGraph: {
    title,
    description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [socialImage],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body id="top" className="min-h-screen bg-ivory text-forest antialiased">
        <a className="skip-link" href="#main">Skip to content</a>
        <div id="root" tabIndex={-1}>
          <Navigation />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
