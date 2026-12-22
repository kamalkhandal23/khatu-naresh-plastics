import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Check } from "lucide-react"
import { company, products, productUrl } from "@/lib/company"
import { Art, Button, Label, TextLink, copy, shell, title } from "@/components/site-ui"
import { Questions } from "@/components/experiences"

type Props = { params: Promise<{ slug: string }> }
const getProduct = (slug: string) => products.find(p => p.slug === slug)
export const dynamicParams = false
export function generateStaticParams() { return products.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug)
  if (!p) return {}
  return { title: p.name, description: p.description, alternates: { canonical: productUrl(p.slug) }, openGraph: { title: p.name, description: p.description, url: productUrl(p.slug), images: [`/materials/${p.id}.svg`] } }
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug)
  if (!p) notFound()
  const path = productUrl(p.slug)
  const contact = `/contact?product=${p.id}`
  const breadcrumb = [["Home", "/"], ["Products", "/products"], [p.name, path]]
  const data = { "@context": "https://schema.org", "@graph": [{ "@type": "Product", name: p.name, description: p.description, image: `${company.site}/materials/${p.id}.svg`, brand: { "@type": "Brand", name: company.name }, url: company.site + path }, { "@type": "BreadcrumbList", itemListElement: breadcrumb.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: company.site + url })) }] }
  return <main id="main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    <section className="bg-forest pt-30 pb-12 text-white lg:pt-37 lg:pb-18"><div className={shell}>
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-3 text-sm text-silver"><Link className="inline-flex min-h-11 items-center underline" href="/">Home</Link><span aria-hidden="true">/</span><Link className="inline-flex min-h-11 items-center underline" href="/products">Products</Link><span aria-hidden="true">/</span><span aria-current="page">{p.name}</span></nav>
      <div className="grid items-center gap-8 lg:grid-cols-2"><div><Label light>Material profile / {p.code}</Label><h1 className={`mt-6 ${title}`}>{p.name}</h1><p className={`mt-5 max-w-lg text-silver ${copy}`}>{p.description}</p><div className="mt-6 flex flex-wrap gap-3"><Button href={`${contact}&type=Bulk%20Supply%20Enquiry`}>Discuss Bulk Supply</Button><Button href={`${contact}&type=Material%20Sample%20Request`} kind="outline">Request a Sample</Button></div></div><Art name={p.id} alt={`Representative sample of ${p.name.toLowerCase()}`} className="aspect-[4/3] rounded-sm" /></div>
    </div></section>
    <section className={`${shell} grid gap-8 py-16 lg:grid-cols-2`}><div><Label>Industrial use</Label><h2 className="mt-4 font-display text-4xl font-bold">Intended applications.</h2><ul className="mt-5 space-y-3">{p.uses.map(use => <li key={use} className="flex items-center gap-3"><Check className="shrink-0 text-emerald" size={19}/>{use}</li>)}</ul></div><div><Label>Material selection</Label><h2 className="mt-4 font-display text-4xl font-bold">Quality and customisation.</h2><p className={`mt-4 ${copy}`}>{p.quality}</p><p className="mt-4 text-sm leading-relaxed">Suitability, material specifications and any regulated use must be verified before selection. Images are representative and do not indicate a specific colour or grade.</p><TextLink href={contact}>Request Product Information</TextLink></div></section>
    <section className="bg-[#e6ede2] py-15"><div className={`${shell} grid gap-7 lg:grid-cols-2`}><h2 className="font-display text-4xl font-bold">Material questions.</h2><Questions entries={[["Can I discuss a customer-specific requirement?", "Yes. Include the intended application, equipment, expected volume and any measurable acceptance criteria."], ["Are specifications available on this page?", "No unverified values are published. Request technical information for the material under consideration."], ["Can I request a sample?", "Yes. Use the sample request enquiry and include the intended application and trial requirements. Availability will be confirmed separately."]]} /></div></section>
    <section className={`${shell} py-14`}><Label>Related materials</Label><h2 className="mt-4 font-display text-3xl font-bold">Explore the catalogue.</h2><div className="mt-3 flex flex-wrap gap-4">{products.filter(other => other.id !== p.id).map(other => <TextLink key={other.id} href={productUrl(other.slug)}>{other.name}</TextLink>)}</div></section>
  </main>
}
