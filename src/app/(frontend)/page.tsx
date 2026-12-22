import type { Metadata } from "next"
import Image from "next/image"
import { ArrowDown, Crosshair, Factory, Layers3, MapPin, Recycle, ScanLine } from "lucide-react"
import { company, faq } from "@/lib/company"
import { Art, Button, Label, TextLink, copy, shell, title } from "@/components/site-ui"
import HeroVisual from "@/components/hero-visual"
import { Catalogue, Circular, Process, Questions } from "@/components/experiences"
import { Partnership } from "@/components/content-sections"

export const metadata: Metadata = { alternates: { canonical: "/" } }
const pillars = [
  { icon: Recycle, title: "Resource Recovery", caption: "Recovering value from waste" },
  { icon: Layers3, title: "Recycled Polymers", caption: "PP, HDPE & customised grades" },
  { icon: Factory, title: "Industrial Manufacturing", caption: "Controlled material processing" },
  { icon: ScanLine, title: "Circular Economy", caption: "Keeping materials in use" },
]

export default function HomePage() {
  return <main id="main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: company.name, url: company.site, email: company.email, address: { "@type": "PostalAddress", addressLocality: "Ranchi", addressRegion: "Jharkhand", addressCountry: "IN" } }) }} />
    <section className="relative isolate min-h-[750px] overflow-hidden bg-[#051610] text-white sm:min-h-[705px]">
      <Image src="/materials/hero.svg" alt="" fill preload unoptimized sizes="100vw" className="-z-30 object-cover object-[60%_center] sm:object-[center_51%]" />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,#051610_0%,rgba(5,22,16,.97)_24%,rgba(5,22,16,.64)_45%,rgba(5,22,16,0)_75%)] max-sm:bg-[linear-gradient(180deg,#051610_7%,rgba(5,22,16,.70)_46%,#051610_96%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(5,22,16,.95),transparent_27%)]" />
      <HeroVisual />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-[122px] right-[5.15%] hidden w-[48%] border-y border-white/15 lg:block"><span className="absolute -top-px right-0 size-5 border-t border-r border-lime/70"/><span className="absolute -right-1 -bottom-1 size-2 bg-lime"/><span className="absolute top-3 right-4 flex items-center gap-2 rounded bg-[#071c17]/90 px-2 py-1 font-mono text-[14px] tracking-wide text-lime"><Crosshair size={15} /> MATERIAL STUDY / 01</span><span className="absolute right-4 bottom-4 rounded bg-[#071c17]/90 px-2 py-1 font-mono text-[14px] text-[#d3dfd6]">POLYMER TRANSFORMATION</span></div>
      <div className={`${shell} relative flex min-h-[750px] flex-col justify-between pt-[142px] pb-6 sm:min-h-[705px] sm:pt-[163px]`}>
        <div className="max-w-[650px]"><Label light>Engineering the Circular Future</Label>
          <h1 className="mt-6 font-display text-[clamp(3.05rem,13vw,4.5rem)] leading-[.85] font-bold tracking-[-.082em] sm:text-[clamp(3.8rem,8.3vw,8.25rem)]"><span className="block overflow-hidden pb-[.09em]"><span className="block animate-[reveal-line_.65s_ease-out_both]">From Waste</span></span><span className="block overflow-hidden pb-[.11em] text-lime"><span className="block animate-[reveal-line_.75s_ease-out_both]">to Worth.</span></span></h1>
          <p className="mt-4 max-w-[430px] text-[16px] leading-[1.72] text-[#d2ded6] sm:text-[17px]">Reimagining plastic waste through responsible recycling, precision processing and sustainable polymer solutions designed for modern industries.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Button href="/products">Explore Our Materials</Button><Button href="/manufacturing" kind="outline">Discover Our Process</Button></div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-5 border-t border-white/20 pt-3 text-[#d2ded6]"><span className="flex items-center gap-2 font-mono text-sm"><MapPin size={17} className="text-lime" aria-hidden="true" />{company.location}</span><a href="#positioning" className="group inline-flex min-h-11 items-center gap-3 font-mono text-sm hover:text-lime">Scroll to explore <ArrowDown className="rounded-full border border-white/40 p-1.5 text-lime transition-transform group-hover:translate-y-1" size={29} aria-hidden="true" /></a></div>
      </div>
    </section>
    <div className="border-y border-white/13 bg-[#0b2119] text-white"><div className={`${shell} grid grid-cols-1 min-[390px]:grid-cols-2 lg:grid-cols-4`}>{pillars.map(({ icon: Icon, title, caption }, i) => <div key={title} className="flex min-h-[100px] items-center gap-3 border-b border-white/12 py-4 lg:border-r lg:border-b-0 lg:px-5 lg:first:pl-0 lg:last:border-r-0"><Icon className="shrink-0 text-lime" size={25} strokeWidth={1.6} aria-hidden="true" /><div><p className="font-display text-[16px] leading-tight font-bold">{title}</p><p className="mt-1 text-sm leading-snug text-silver">{caption}</p></div><span className="ml-auto hidden self-start font-mono text-[12px] text-silver xl:block">0{i + 1}</span></div>)}</div></div>
    <section id="positioning" className="bg-ivory py-18 lg:py-24"><div className={shell}><Label>01 / The value of recovery</Label><div className="mt-7 grid items-end gap-7 lg:grid-cols-[1.5fr_1fr]"><h2 className="font-display text-[clamp(2.5rem,4.8vw,5.2rem)] leading-[.99] font-bold tracking-[-.063em]">Plastic waste is not the end.<br /><span className="text-emerald">It’s the beginning.</span></h2><p className={`max-w-md text-graphite ${copy}`}>Sri Khatu Naresh Plastics LLP is focused on transforming discarded PP and HDPE into valuable recycled polymers through structured procurement, controlled processing and quality-focused manufacturing.</p></div>
      <div className="mt-11 grid border border-forest/15 lg:grid-cols-[1.14fr_1fr]"><Art name="plant" alt="Representative plastic recycling extrusion line" className="min-h-[260px] lg:min-h-[380px]" /><div className="bg-white p-6 sm:p-10 lg:p-12"><Label>Who we are</Label><h3 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight">Building value through responsible manufacturing.</h3><p className={`mt-4 text-graphite ${copy}`}>Based in Ranchi, we focus on recycled materials for manufacturers, processors and distributors. Our approach links waste procurement, controlled processing and long-term industrial relationships.</p><div className="mt-5"><TextLink href="/about">Discover Our Story</TextLink></div></div></div>
    </div></section>
    <Catalogue /><Process /><Circular />
    <section className="py-20"><div className={`${shell} grid gap-8 lg:grid-cols-[.8fr_1.2fr]`}><div><Label>Business enquiries</Label><h2 className={`mt-5 ${title}`}>Frequently asked questions.</h2><div className="mt-5"><TextLink href="/contact">Talk to us</TextLink></div></div><Questions entries={faq} /></div></section>
    <Partnership />
  </main>
}
