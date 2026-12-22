import type { MetadataRoute } from "next"
import { company, pages, products, productUrl } from "@/lib/company"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...Object.keys(pages).map(page => `/${page}`), ...products.map(p => productUrl(p.slug))].map(path => ({ url: company.site + path }))
}
