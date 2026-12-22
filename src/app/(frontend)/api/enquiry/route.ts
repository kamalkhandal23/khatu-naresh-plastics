import { company } from "@/lib/company"
import { enquirySchema } from "@/lib/enquiry"

const attempts = new Map<string, { count: number; until: number }>()
const response = (message: string, status: number) => Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } })
const configured = () => !!(process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM_EMAIL)

export function GET() {
  return Response.json({ available: configured() }, { headers: { "Cache-Control": "no-store" } })
}

export async function POST(request: Request) {
  if (!configured()) return response("Online sending is unavailable. Please email us directly.", 503)
  if (request.headers.get("sec-fetch-site") === "cross-site") return response("Request was not accepted.", 403)
  if (!request.headers.get("content-type")?.startsWith("application/json")) return response("Use the business enquiry form.", 415)
  const now = Date.now()
  const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "shared"
  for (const [key, item] of attempts) if (item.until < now) attempts.delete(key)
  const rate = attempts.get(ip) ?? { count: 0, until: now + 600_000 }
  if (rate.count >= 5 || attempts.size >= 1500) return response("Too many attempts. Please wait or contact us by email.", 429)
  attempts.set(ip, { ...rate, count: rate.count + 1 })
  try {
    const reader = request.body?.getReader()
    if (!reader) return response("No enquiry details were received.", 400)
    const decoder = new TextDecoder()
    let length = 0
    let body = ""
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      length += value.byteLength
      if (length > 16_384) { await reader.cancel(); return response("Enquiry details are too long.", 413) }
      body += decoder.decode(value, { stream: true })
    }
    let data: unknown
    try { data = JSON.parse(body + decoder.decode()) } catch { return response("Invalid enquiry details.", 400) }
    const result = enquirySchema.safeParse(data)
    if (!result.success) return response("Please check the enquiry fields and submit again.", 422)
    const { name, company: business, email, phone, city, business: businessType, product, type, volume, message } = result.data
    const delivered = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({ from: process.env.ENQUIRY_FROM_EMAIL, to: [company.email], reply_to: email, subject: `Website enquiry: ${type}`, text: `Name: ${name}\nCompany: ${business}\nEmail: ${email}\nPhone: ${phone}\nCity / State: ${city}\nBusiness type: ${businessType}\nProduct: ${product}\nMonthly tonnes: ${volume || "Not specified"}\n\nRequirements:\n${message}` }),
    })
    if (!delivered.ok) return response("Your enquiry could not be sent. Please email us directly.", 502)
    return response("Your enquiry was accepted for email delivery. Thank you for contacting us.", 200)
  } catch { return response("Your enquiry could not be sent. Please email us directly.", 502) }
}
