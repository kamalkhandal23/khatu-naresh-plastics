import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Mail, MapPin } from "lucide-react"
import { company, pages, products, productUrl, quality } from "@/lib/company"
import { Art, Button, Label, TextLink, copy, shell, title } from "@/components/site-ui"
import { Catalogue, Circular, IndustryList, Process } from "@/components/experiences"
import { AboutContent, Partnership, Roadmap, Rows } from "@/components/content-sections"
import EnquiryForm from "@/components/enquiry-form"

type Props = { params: Promise<{ section: string }> }
type Section = keyof typeof pages
const isSection = (s: string): s is Section => Object.hasOwn(pages, s)
export const dynamicParams = false
export function generateStaticParams() { return Object.keys(pages).map(section => ({ section })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params
  if (!isSection(section)) return {}
  const [name, , description] = pages[section]
  return { title: name, description, alternates: { canonical: `/${section}` }, openGraph: { title: `${name} | ${company.name}`, description, url: `/${section}`, images: ["/materials/hero.svg"] } }
}

const privacy = [
  ["Information you provide", "When you contact us, we receive the business and contact details you choose to share, including your name, company, email, phone, location and requirements. Please do not send sensitive personal information."],
  ["How it is used", "We use enquiry details to respond, assess material or partnership requirements and continue relevant business correspondence. The form does not create an account or store submissions in a website database."],
  ["Email service and retention", "When online sending is configured, a transactional email provider processes the submission on our behalf. Correspondence may be retained in business email systems as needed for follow-up and applicable obligations."],
  ["Questions and requests", `To ask about your information, corrections or deletion, contact ${company.email}.`],
]
const terms = [
  ["Informational purpose", "This website provides an overview of our business, materials and manufacturing plans. It does not sell products or create a supply contract."],
  ["Application suitability", "Catalogue content and representative imagery are illustrative. Confirm availability, grade information and any applicable approvals with us, and validate suitable use before production."],
  ["Commercial arrangements", "Supply, samples, pricing, timing and acceptance criteria are subject to separately agreed terms. An enquiry is not an order or a guarantee of supply."],
  ["Contact", `For questions about the website or its content, contact ${company.email}.`],
]

export default async function SectionPage({ params }: Props) {
  const { section } = await params
  if (!isSection(section)) notFound()
  const [name, heading, intro] = pages[section]
  const art = section === "products" ? "custom" : section === "quality" ? "hdpe" : section === "sustainability" ? "hero" : ["about", "manufacturing", "industries"].includes(section) ? "plant" : null
  const business = !["contact", "privacy-policy", "terms-and-conditions"].includes(section)
  return <main id="main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: company.site }, { "@type": "ListItem", position: 2, name, item: `${company.site}/${section}` }] }) }} />
    <section className="relative isolate overflow-hidden bg-forest pt-32 pb-13 text-white sm:pt-39 sm:pb-19">
      {art && <><div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[68%]"><Art name={art} alt="" className="h-full" /></div><div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#071c17_12%,rgba(7,28,23,.96)_44%,rgba(7,28,23,.64)_100%)]" /></>}
      <div className={shell}><nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-3 text-sm text-silver"><Link className="inline-flex min-h-11 items-center underline hover:text-white" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{name}</span></nav><Label light>{name}</Label><h1 className={`mt-5 max-w-[900px] ${title}`}>{heading}</h1><p className={`mt-5 max-w-xl text-[#d4e0d8] ${copy}`}>{intro}</p></div>
    </section>
    {section === "about" && <AboutContent />}
    {section === "products" && <><Catalogue/><section className={`${shell} py-16`}><Label>Catalogue index</Label><h2 className="mt-5 font-display text-4xl font-bold">Compare the material families.</h2><ul className="mt-6 grid gap-4 md:grid-cols-3">{products.map(p => <li key={p.id} className="border border-forest/20 bg-white p-5"><span className="font-mono text-sm text-emerald">{p.code}</span><h3 className="mt-3 font-display text-xl font-bold">{p.name}</h3><p className="mt-3 text-sm leading-relaxed">{p.description}</p><TextLink href={productUrl(p.slug)}>Material information</TextLink></li>)}</ul></section></>}
    {section === "manufacturing" && <><Process/><Roadmap/><div className={`${shell} py-12`}><Button href="/quality" kind="dark">Explore Quality Assurance</Button></div></>}
    {section === "quality" && <section className={`${shell} grid gap-10 py-16 lg:grid-cols-[.8fr_1.2fr]`}><div><Art name="hdpe" alt="Representative material sample for visual inspection" className="aspect-[4/3]" /><p className="mt-3 text-sm text-graphite">Representative sample imagery. No test data or certification is implied.</p></div><div><Label>Quality by design</Label><h2 className="mt-4 mb-6 font-display text-4xl font-bold">What we evaluate and why.</h2><Rows rows={quality}/></div></section>}
    {section === "industries" && <section className={`${shell} grid gap-9 py-16 lg:grid-cols-[.85fr_1.15fr]`}><div><Label>Industrial applications</Label><h2 className="mt-4 font-display text-4xl font-bold">Start with the end use.</h2><p className={`mt-4 ${copy}`}>Tell us what you make, how you process it and what the finished product needs to do. We can then discuss materials and trial requirements.</p><div className="mt-5"><Button href="/products" kind="dark">Explore Our Materials</Button></div></div><IndustryList /></section>}
    {section === "sustainability" && <><Circular/><section className={`${shell} grid gap-8 py-16 lg:grid-cols-[.9fr_1.1fr]`}><div><Label>Responsible manufacturing</Label><h2 className="mt-4 font-display text-4xl font-bold">Recycling today. Supplying tomorrow.</h2></div><Rows rows={[["Responsible plastic waste management", "Work with collectors and suppliers to source suitable PP and HDPE waste."], ["Resource recovery", "Sort and prepare usable materials so they can re-enter production."], ["Efficient material utilisation", "Develop recycled inputs around an application rather than assuming every recovered material fits every use."], ["Circular industrial development", "Build relationships between raw material suppliers, processors and long-term industrial buyers."]]} /></section></>}
    {section === "contact" && <section className={`${shell} grid items-start gap-9 py-14 lg:grid-cols-[.74fr_1.26fr]`}><div><Label>Official contact</Label><h2 className="mt-5 font-display text-4xl font-bold">{company.name}</h2><a className="mt-4 flex min-h-11 items-center gap-2 text-sm font-bold break-all underline" href={`mailto:${company.email}`}><Mail size={18} className="shrink-0"/>{company.email}</a><p className="mt-2 flex items-center gap-2 text-sm"><MapPin size={18}/>{company.location}</p><p className="mt-5 text-sm leading-relaxed">Website: srikhatunareshplastics.in</p><div className="mt-4"><TextLink href="/privacy-policy">How we use your details</TextLink></div></div><EnquiryForm /></section>}
    {(section === "privacy-policy" || section === "terms-and-conditions") && <section className={`${shell} py-14`}><div className="max-w-3xl"><h2 className="mb-6 font-display text-3xl font-bold">{section === "privacy-policy" ? "Enquiry information" : "Website use"}</h2><Rows rows={section === "privacy-policy" ? privacy : terms} /></div></section>}
    {business && <Partnership />}
  </main>
}
