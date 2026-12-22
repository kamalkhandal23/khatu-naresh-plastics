import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, ArrowUp, MapPin, Recycle } from "lucide-react"
import type { ReactNode } from "react"
import { company, products, productUrl } from "@/lib/company"

export const shell = "mx-auto w-full max-w-[1600px] px-5 sm:px-9 lg:px-[5.15%]"
export const title = "font-display text-[clamp(2.55rem,5.3vw,5.4rem)] font-bold leading-[.99] tracking-[-.061em] text-balance"
export const copy = "text-[16px] leading-[1.7]"

export function Label({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`flex items-center gap-3 font-mono text-[14px] font-medium uppercase tracking-[.11em] ${light ? "text-lime" : "text-emerald"}`}><span aria-hidden="true" className="inline-block size-2 shrink-0 bg-current" />{children}</p>
}

export function Button({ href, children, kind = "lime" }: { href: string; children: ReactNode; kind?: "lime" | "outline" | "dark" }) {
  return <Link href={href} className={`group inline-flex min-h-12 items-center justify-between gap-4 rounded-[4px] border px-[17px] py-2.5 text-sm font-bold transition-colors ${kind === "lime" ? "border-lime bg-lime text-forest hover:border-white hover:bg-white" : kind === "dark" ? "border-forest bg-forest text-white hover:bg-emerald" : "border-[#82958a] bg-[#061d16]/45 text-white hover:border-lime hover:text-lime"}`}>{children}<ArrowUpRight aria-hidden="true" size={17} className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
}

export function Logo() {
  return <Link href="/" aria-label={`${company.name} home`} className="inline-flex min-h-11 shrink-0 items-center gap-2.5 text-white">
    <span className="grid size-10 shrink-0 place-items-center rounded-[9px] border border-lime/50 bg-lime/10 text-lime"><Recycle size={24} strokeWidth={2} aria-hidden="true" /></span>
    <span className="font-display text-[16px] leading-[1.05] font-bold tracking-[.025em]">SRI KHATU NARESH<span className="mt-1 block text-[14px] tracking-[.17em] text-silver">PLASTICS LLP</span></span>
  </Link>
}

export function Art({ name, alt, className = "", eager = false }: { name: string; alt: string; className?: string; eager?: boolean }) {
  return <div className={`relative isolate overflow-hidden bg-[#112c24] ${className}`}><Image src={`/materials/${name}.svg`} alt={alt} fill unoptimized preload={eager} sizes={name === "hero" ? "100vw" : "(max-width: 768px) 100vw, 55vw"} className="object-cover" /></div>
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="group inline-flex min-h-11 items-center gap-3 text-sm font-bold underline decoration-current/40 underline-offset-5 hover:decoration-current">{children}<ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" /></Link>
}

export function Footer() {
  return <footer className="bg-[#051611] text-white">
    <div className={`${shell} grid gap-9 py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.25fr]`}>
      <div><Logo /><p className="mt-5 max-w-64 text-sm leading-relaxed text-silver">Recovered plastics. Recycled polymers. A circular approach to industrial supply.</p></div>
      <div><h2 className="mb-2 font-bold text-lime">Company</h2>{[["About Us", "/about"], ["Manufacturing", "/manufacturing"], ["Quality Assurance", "/quality"], ["Industries", "/industries"], ["Sustainability", "/sustainability"]].map(([name, href]) => <Link key={href} href={href} className="flex min-h-11 items-center text-sm text-silver hover:text-white">{name}</Link>)}</div>
      <div><h2 className="mb-2 font-bold text-lime">Materials</h2>{products.map(p => <Link key={p.id} href={productUrl(p.slug)} className="flex min-h-11 items-center text-sm text-silver hover:text-white">{p.name}</Link>)}<Link href="/contact" className="flex min-h-11 items-center text-sm text-silver hover:text-white">Business enquiries</Link></div>
      <div><h2 className="mb-2 font-bold text-lime">Get in touch</h2><a className="flex min-h-11 items-center text-sm break-all text-silver hover:text-white" href={`mailto:${company.email}`}>{company.email}</a><p className="flex items-center gap-2 text-sm text-silver"><MapPin aria-hidden="true" size={16} />{company.location}</p></div>
    </div>
    <div className={`${shell} flex flex-wrap items-center justify-between gap-x-6 border-t border-white/15 py-4 text-sm text-silver`}><p>© {new Date().getFullYear()} {company.name}</p><div className="flex flex-wrap items-center gap-x-5"><Link className="flex min-h-11 items-center hover:text-white" href="/privacy-policy">Privacy Policy</Link><Link className="flex min-h-11 items-center hover:text-white" href="/terms-and-conditions">Terms &amp; Conditions</Link><a href="#top" className="grid size-11 place-items-center rounded-full border border-white/25 hover:text-lime" aria-label="Back to top"><ArrowUp size={18} /></a></div></div>
  </footer>
}
