"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react"
import { motion, useScroll, useReducedMotion } from "framer-motion"
import { Logo, shell } from "./site-ui"
import { products, productUrl } from "@/lib/company"

const links = [["Home", "/"], ["About Us", "/about"], ["Products", "/products"], ["Manufacturing", "/manufacturing"], ["Industries", "/industries"], ["Sustainability", "/sustainability"], ["Contact", "/contact"]]

export default function Navigation() {
  const path = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const productButton = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()
  const reduced = useReducedMotion()
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 18)
    check()
    window.addEventListener("scroll", check, { passive: true })
    return () => window.removeEventListener("scroll", check)
  }, [])
  useEffect(() => {
    if (open) {
      dialog.current?.showModal()
      const prior = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => { document.body.style.overflow = prior; dialog.current?.close() }
    }
  }, [open])
  function closeMenu() { setOpen(false); trigger.current?.focus() }
  return <header className={`fixed inset-x-0 top-0 z-50 border-b border-white/12 text-white transition-colors ${scrolled ? "bg-[#071c17]/95 backdrop-blur-xl" : "bg-[#071c17]/65"}`}>
    <div className={`${shell} flex h-[72px] items-center justify-between gap-4 lg:h-[78px]`}>
      <Logo />
      <nav aria-label="Main navigation" className="hidden items-center gap-3 min-[1150px]:flex xl:gap-4 2xl:gap-6">{links.map(([name, href]) => {
        const active = href === "/" ? path === href : path.startsWith(href)
        const linkClass = `relative flex min-h-11 items-center whitespace-nowrap text-sm font-medium transition-colors hover:text-lime ${active ? "text-lime after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-lime" : "text-[#e2eae4]"}`
        if (href !== "/products") return <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={linkClass}>{name}</Link>
        return <div key={href} className="relative" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(false) }} onKeyDown={e => { if (e.key === "Escape") { setDropdown(false); productButton.current?.focus() } }}>
          <button ref={productButton} className={`${linkClass} gap-1`} aria-expanded={dropdown} aria-controls="products-menu" onClick={() => setDropdown(!dropdown)}>{name}<ChevronDown size={15} /></button>
          <div id="products-menu" hidden={!dropdown} className="absolute top-full left-0 mt-2 w-64 rounded-md border border-white/20 bg-forest p-2 shadow-2xl">{[["All materials", "/products"], ...products.map(p => [p.name, productUrl(p.slug)])].map(([text, url]) => <Link key={url} href={url} onClick={() => setDropdown(false)} aria-current={path === url ? "page" : undefined} className="flex min-h-11 items-center rounded px-3 text-sm hover:bg-white/10 hover:text-lime">{text}</Link>)}</div>
        </div>
      })}</nav>
      <Link href="/contact" className="hidden min-h-11 shrink-0 items-center gap-2 rounded-[4px] border border-lime/75 px-3 text-sm font-bold text-lime transition-colors hover:bg-lime hover:text-forest min-[1150px]:inline-flex">Request an Enquiry <ArrowUpRight size={16} aria-hidden="true" /></Link>
      <button ref={trigger} onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open} className="grid size-11 place-items-center rounded border border-white/35 min-[1150px]:hidden"><Menu size={22} /></button>
    </div>
    {!reduced && <motion.div className="pointer-events-none absolute bottom-0 h-px w-full origin-left bg-lime" style={{ scaleX: scrollYProgress }} />}
    <dialog ref={dialog} onCancel={e => { e.preventDefault(); closeMenu() }} className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-forest p-6 text-white" aria-label="Mobile navigation">
      {open && <><div className="mb-7 flex items-center justify-between gap-4"><Logo /><button autoFocus onClick={closeMenu} className="grid size-11 place-items-center border border-white/30" aria-label="Close navigation"><X /></button></div>
      <nav aria-label="Mobile navigation" className="grid">{links.map(([name, href], i) => <motion.div key={href} initial={reduced ? false : { x: -12 }} animate={{ x: 0 }} transition={{ delay: i * .035 }}><Link onClick={closeMenu} aria-current={path === href ? "page" : undefined} href={href} className="flex min-h-12 items-center justify-between border-b border-white/20 font-display text-xl font-bold">{name}<ArrowUpRight size={16} /></Link></motion.div>)}</nav>
      <Link onClick={closeMenu} href="/contact" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded bg-lime px-4 font-bold text-forest">Request an Enquiry <ArrowUpRight size={17} /></Link></>}
    </dialog>
  </header>
}
