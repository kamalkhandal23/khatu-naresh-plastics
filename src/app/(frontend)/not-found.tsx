import { Button, Label, shell, title } from "@/components/site-ui"

/**
 * Custom not-found page for the frontend.
 * This renders when `notFound()` is called from any page in the (frontend) route group.
 *
 * Customize this component to match your app's design and provide helpful navigation.
 */
export default function NotFound() {
  return (
    <main id="main" className="min-h-[66vh] bg-forest pt-40 pb-20 text-white"><div className={shell}><Label light>404 / Page not found</Label><h1 className={`mt-5 ${title}`}>This route ends here.</h1><p className="mt-4 text-silver">The page may have moved. Return home or explore our recycled materials.</p><div className="mt-6 flex flex-wrap gap-3"><Button href="/">Return Home</Button><Button href="/products" kind="outline">Explore Materials</Button></div></div></main>
  )
}
