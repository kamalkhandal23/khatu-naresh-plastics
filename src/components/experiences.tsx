"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowDown, ArrowRight, Boxes, Check, CirclePlus, Recycle } from "lucide-react"
import { Art, Button, Label, TextLink, copy, shell, title } from "./site-ui"
import { industry, loop, products, productUrl, stages } from "@/lib/company"

export function Catalogue() {
  const [index, setIndex] = useState(0)
  const product = products[index]
  return <section id="materials" className="bg-forest py-20 text-white lg:py-28"><div className={shell}>
    <Label light>02 / Material catalogue</Label>
    <div className="mt-6 flex flex-wrap items-end justify-between gap-5"><h2 className={title}>Recycled materials.<br /><span className="text-lime">Engineered for application.</span></h2><TextLink href="/products">View all materials</TextLink></div>
    <div className="mt-9 grid grid-cols-1 border-y border-white/20 sm:grid-cols-3" aria-label="Select a material">{products.map((p, i) => <button key={p.id} type="button" aria-pressed={index === i} onClick={() => setIndex(i)} className={`flex min-h-13 items-center gap-4 border-b border-white/20 px-4 text-left text-sm font-bold transition-colors sm:border-r sm:border-b-0 ${index === i ? "bg-lime text-forest" : "text-white hover:bg-white/10"}`}><span className="font-mono">0{i + 1}</span>{p.short}</button>)}</div>
    <div key={product.id} className="mt-5 grid bg-[#102b22] motion-safe:animate-[material-enter_.22s_ease-out] lg:grid-cols-[1.25fr_1fr]">
      <Art name={product.id} alt={`Representative macro view of ${product.name.toLowerCase()}`} className="min-h-[250px] lg:min-h-[420px]" />
      <div className="p-6 sm:p-10 lg:p-12"><Label light>{product.code}</Label><h3 className="mt-5 font-display text-4xl font-bold tracking-tight">{product.name}</h3><p className={`mt-4 text-silver ${copy}`}>{product.description}</p><ul className="mt-5 space-y-3">{product.uses.map(use => <li key={use} className="flex items-center gap-3 text-sm"><Check className="shrink-0 text-lime" size={17} />{use}</li>)}</ul><div className="mt-8 flex flex-wrap gap-3"><Button href={productUrl(product.slug)}>Explore Material</Button><TextLink href={`/contact?product=${product.id}`}>Discuss Requirements</TextLink></div></div>
    </div>
  </div></section>
}

function ProcessDrawing({ active }: { active: number }) {
  const reduced = useReducedMotion()
  return <svg viewBox="0 0 480 265" className="h-auto w-full" role="img" aria-label={`Representative process schematic: ${stages[active][0]}`}>
    <defs><pattern id="process-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="#315446" strokeWidth="1"/></pattern></defs>
    <rect width="480" height="265" fill="url(#process-grid)"/>
    <path d="M40 196H440M60 216H420M74 218v27m332-27v27M124 196v20m57-20v20m60-20v20m60-20v20m57-20v20" fill="none" stroke="#a9b5af" strokeWidth="2" />
    <path d={active < 3 ? "M129 95h145l-24 59v42h-90v-42z M160 154h90m-100-31h108M290 147h56v49h-56z" : active < 7 ? "M80 153h272v41H80z M140 74h95l-18 45h-58z M176 120v31m30-31v31m-87 15 24 16 28-16 28 16 28-16 28 16 28-16 28 16 26-16 M352 165h36v20h-36" : "M125 111h73l10 20v64h-92v-64z M255 111h73l10 20v64h-92v-64z M126 137h72m59 0h69m-195 37h60m70 0h60"} stroke="#b6e85b" strokeWidth="2" fill="#163e31" />
    {Array.from({ length: 14 }, (_, i) => <motion.circle key={i} cx={50 + i * 27} cy={183 - i % 3 * 5} r={active < 5 ? 2 + i % 3 : 3} fill={i % 2 ? "#b6e85b" : "#81ab97"} animate={reduced ? undefined : { x: [0, 7, 0], y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 2.4, delay: i * .08 }} />)}
  </svg>
}

export function Process() {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting && matchMedia("(min-width: 1024px)").matches) setActive(Number((entry.target as HTMLElement).dataset.stage)) }) }, { rootMargin: "-36% 0px -42% 0px" })
    list.current?.querySelectorAll("li").forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return <section className="bg-ivory py-20 lg:py-28"><div className={shell}><Label>03 / Manufacturing</Label><h2 className={`mt-6 ${title}`}>Nine stages.<br />One circular journey.</h2>
    <div className="mt-10 grid items-start gap-7 lg:grid-cols-[1.07fr_1fr] lg:gap-14">
      <div className="overflow-hidden bg-forest text-white lg:sticky lg:top-28"><div className="flex items-center justify-between gap-3 px-5 py-4 text-sm"><span className="font-mono text-lime">PROCESS / 0{active + 1}</span><span className="text-silver">Representative schematic</span></div><ProcessDrawing active={active} /><div className="p-5"><h3 className="font-display text-3xl font-bold">{stages[active][0]}</h3><p className="mt-2 text-sm leading-relaxed text-silver">{stages[active][1]}</p><progress aria-label="Manufacturing stage" value={active + 1} max={9} className="mt-4 h-1 w-full accent-lime" /></div></div>
      <ol ref={list} className="border-t border-forest/20">{stages.map(([name, desc], i) => <li data-stage={i} className="border-b border-forest/20" key={name}><button onClick={() => setActive(i)} aria-pressed={i === active} className={`group flex min-h-[84px] w-full items-start gap-4 px-3 py-4 text-left hover:bg-emerald/10 sm:px-5 ${i === active ? "bg-emerald/10" : ""}`}><span className="pt-1 font-mono text-sm text-emerald">0{i + 1}</span><span className="flex-1"><span className="block font-display text-xl font-bold">{name}</span><span className="mt-1 block text-sm leading-relaxed text-graphite">{desc}</span></span><ArrowRight className="mt-1 shrink-0 text-emerald transition-transform group-hover:translate-x-1" size={17} /></button></li>)}</ol>
    </div></div></section>
}

export function Circular() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  return <section className="bg-[#102e23] py-20 text-white lg:py-28"><div className={`${shell} grid items-center gap-10 lg:grid-cols-2`}>
    <div><Label light>04 / Circular economy</Label><h2 className={`mt-6 ${title}`}>The future<br />is <span className="text-lime">circular.</span></h2><div className="mt-7 grid grid-cols-1 gap-2 sm:grid-cols-2">{loop.map(([name], i) => <button key={name} aria-pressed={active === i} onClick={() => setActive(i)} className={`min-h-11 rounded-sm border px-3 text-left text-sm font-semibold ${active === i ? "border-lime bg-lime text-forest" : "border-white/25 hover:border-lime"}`}>0{i + 1} / {name}</button>)}</div><div className="mt-5 min-h-24 border-l-2 border-lime pl-4" aria-live="polite"><h3 className="font-display text-xl font-bold">{loop[active][0]}</h3><p className="mt-1 text-sm leading-relaxed text-silver">{loop[active][1]}</p></div></div>
    <div className="relative mx-auto aspect-square w-full max-w-[440px]"><svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true"><circle cx="200" cy="200" r="167" fill="none" stroke="#385a47" strokeDasharray="3 6"/><circle cx="200" cy="200" r="134" fill="#0b241b" stroke="#809987"/><circle cx="200" cy="200" r="92" fill="none" stroke="#385a47"/><motion.circle cx="200" cy="66" r="4" fill="#b6e85b" className="origin-center" animate={reduced ? undefined : { rotate: 360 }} transition={{ repeat: Infinity, duration: 13, ease: "linear" }} />{loop.map(([name], i) => { const a = i * Math.PI / 3 - Math.PI / 2; const x = 200 + Math.cos(a) * 134; const y = 200 + Math.sin(a) * 134; return <g key={name}><circle cx={x} cy={y} r="18" fill={i === active ? "#b6e85b" : "#123d2e"} stroke="#b6e85b" /><text x={x} y={y + 5} textAnchor="middle" fontFamily="monospace" fontSize="14" fill={i === active ? "#071c17" : "#f4f5ef"}>0{i + 1}</text></g> })}</svg><Recycle aria-hidden="true" className="absolute top-1/2 left-1/2 size-[24%] -translate-1/2 text-lime" strokeWidth={1.25} /></div>
  </div></section>
}

export function IndustryList() {
  const [active, setActive] = useState<number | null>(0)
  const reduced = useReducedMotion()
  return <div className="grid gap-2">{industry.map(([name, desc], i) => <div className="overflow-hidden border border-forest/20 bg-white" key={name}><button aria-expanded={active === i} aria-controls={`industry-${i}`} onClick={() => setActive(active === i ? null : i)} className="flex min-h-16 w-full items-center gap-4 px-5 text-left hover:bg-emerald/10"><Boxes className="shrink-0 text-emerald" size={19}/><span className="flex-1 font-display text-xl font-bold">{name}</span><CirclePlus size={19} className={`shrink-0 transition-transform ${active === i ? "rotate-45" : ""}`} /></button><div id={`industry-${i}`} hidden={active !== i}><motion.p initial={reduced ? false : { opacity: .5 }} animate={{ opacity: 1 }} className="px-5 pb-5 text-sm leading-relaxed">{desc}</motion.p></div></div>)}</div>
}

export function Questions({ entries }: { entries: string[][] }) {
  return <div className="divide-y divide-forest/20 border-y border-forest/20">{entries.map(([q, a]) => <details name="questions" key={q} className="group"><summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 text-left font-semibold [&::-webkit-details-marker]:hidden">{q}<ArrowDown size={17} className="shrink-0 transition-transform group-open:rotate-180" /></summary><p className={`max-w-2xl pb-5 text-graphite ${copy}`}>{a}</p></details>)}</div>
}
