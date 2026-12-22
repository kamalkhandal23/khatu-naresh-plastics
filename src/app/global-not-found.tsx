import type { Metadata } from "next"
import { Footer, Logo, shell } from "@/components/site-ui"
import NotFound from "./(frontend)/not-found"
import "./(frontend)/styles.css"

export const metadata: Metadata = {
  title: "Page not found | Sri Khatu Naresh Plastics LLP",
  icons: "/polymer-mark.svg",
}

export default function GlobalNotFound() {
  return <html lang="en"><body id="top">
    <header className="absolute inset-x-0 top-0 border-b border-white/15 text-white"><div className={`${shell} py-4`}><Logo /></div></header>
    <NotFound />
    <Footer />
  </body></html>
}
