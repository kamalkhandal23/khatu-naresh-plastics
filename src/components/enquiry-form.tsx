"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { ArrowUpRight } from "lucide-react"
import { company, products } from "@/lib/company"
import { businessTypes, enquirySchema, enquiryTypes, productChoices, type EnquiryFields } from "@/lib/enquiry"

const input = "mt-1.5 min-h-12 w-full rounded-sm border border-forest/35 bg-white px-3 py-2.5 text-sm text-forest focus:border-emerald"
const fields = [
  ["name", "Full Name", "text", "name"], ["company", "Company Name", "text", "organization"], ["email", "Business Email", "email", "email"],
  ["phone", "Phone Number", "tel", "tel"], ["city", "City / State", "text", "address-level2"], ["volume", "Monthly Requirement in MT (Optional)", "text", "off"],
] as const
const selects = [["business", "Business Type", businessTypes], ["product", "Interested Product", productChoices], ["type", "Enquiry Type", enquiryTypes]] as const

export default function EnquiryForm() {
  const { register, handleSubmit, setValue, setError, reset, formState: { errors, isSubmitting } } = useForm<EnquiryFields>({ defaultValues: { website: "", consent: false, volume: "" }, shouldFocusError: true })
  const [feedback, setFeedback] = useState("")
  const [available, setAvailable] = useState<boolean | null>(null)
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const productIndex = products.findIndex(p => p.id === params.get("product"))
    if (productIndex >= 0) setValue("product", productChoices[productIndex])
    const type = enquiryTypes.find(item => item === params.get("type"))
    if (type) setValue("type", type)
    fetch("/api/enquiry", { cache: "no-store" }).then(r => r.json()).then(r => setAvailable(r.available === true)).catch(() => setAvailable(false))
  }, [setValue])
  function error(key: keyof EnquiryFields) {
    return errors[key]?.message ? <span id={`${key}-error`} className="mt-1.5 block text-sm font-medium text-[#922d25]">{errors[key].message}</span> : null
  }
  function aria(key: keyof EnquiryFields) {
    return { "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `${key}-error` : undefined }
  }
  return <form noValidate className="border border-forest/20 bg-white p-5 sm:p-8" onSubmit={handleSubmit(async values => {
    setFeedback("")
    const result = enquirySchema.safeParse(values)
    if (!result.success) {
      result.error.issues.forEach((issue, i) => { if (issue.path[0]) setError(issue.path[0] as keyof EnquiryFields, { message: issue.message }, { shouldFocus: i === 0 }) })
      return
    }
    try {
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(result.data) })
      const body = await response.json()
      setFeedback(body.message ?? "Your enquiry was not sent. Please email us directly.")
      if (response.ok) reset()
    } catch { setFeedback("Your enquiry was not sent. Please email us directly.") }
  })}>
    <h2 className="font-display text-3xl font-bold">Business enquiry</h2>
    {available === false && <p className="mt-3 rounded bg-[#e8eee3] p-3 text-sm leading-relaxed">Online sending is currently unavailable. Please <a className="font-bold underline" href={`mailto:${company.email}`}>email us directly</a> to discuss your requirements.</p>}
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {fields.map(([key, text, type, auto]) => <label className="text-sm font-semibold" key={key}>{text}<input className={input} type={type} autoComplete={auto} inputMode={key === "volume" ? "decimal" : undefined} required={key !== "volume"} {...register(key)} {...aria(key)} />{error(key)}</label>)}
      {selects.map(([key, text, options]) => <label className="text-sm font-semibold" key={key}>{text}<select className={input} required defaultValue="" {...register(key)} {...aria(key)}><option value="" disabled>Select an option</option>{options.map(option => <option key={option}>{option}</option>)}</select>{error(key)}</label>)}
      <label className="text-sm font-semibold sm:col-span-2">Additional Requirements<textarea className={`${input} min-h-28`} maxLength={2500} required {...register("message")} {...aria("message")} />{error("message")}</label>
      <label className="hidden" aria-hidden="true">Leave empty<input tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      <div className="sm:col-span-2"><label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" className="size-5 shrink-0 accent-emerald" required {...register("consent")} {...aria("consent")} />I consent to the use of these details to respond to my business enquiry.</label>{error("consent")}</div>
    </div>
    <button type="submit" disabled={isSubmitting || available !== true} className="mt-5 inline-flex min-h-12 items-center gap-3 rounded bg-lime px-4 text-sm font-bold disabled:cursor-not-allowed disabled:bg-[#e0e7dc]">{isSubmitting ? "Sending…" : "Submit Enquiry"}<ArrowUpRight size={17}/></button>
    <p role="status" className="mt-3 text-sm font-semibold">{feedback}</p>
  </form>
}
