"use client"

import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react"

const Scene = lazy(() => import("./polymer-scene"))
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export default function HeroVisual() {
  const host = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const media = matchMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)")
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const update = () => setEnabled(media.matches && !connection?.saveData && !!window.WebGL2RenderingContext)
    const timer = window.setTimeout(update, 650)
    media.addEventListener("change", update)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (host.current) observer.observe(host.current)
    return () => { clearTimeout(timer); media.removeEventListener("change", update); observer.disconnect() }
  }, [])
  return <div ref={host} aria-hidden="true" className="pointer-events-none absolute inset-y-5 right-0 hidden w-[62%] lg:block">{enabled && <SceneBoundary><Suspense fallback={null}><Scene running={visible} /></Suspense></SceneBoundary>}</div>
}
