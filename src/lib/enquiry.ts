import { z } from "zod"

export const enquiryTypes = ["Recycled PP Granules", "Recycled HDPE Granules", "Customised Polymer Grades", "Bulk Supply Enquiry", "Material Sample Request", "Plastic Waste Supply", "Distributor Partnership", "General Business Enquiry"] as const
export const businessTypes = ["Manufacturer", "Injection moulder", "Packaging business", "Distributor", "Waste aggregator", "Industrial scrap supplier", "Other"] as const
export const productChoices = ["Recycled PP Granules", "Recycled HDPE Granules", "Customised Polymer Grades", "Not sure / not applicable"] as const

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  company: z.string().trim().min(2, "Enter your company name.").max(160),
  email: z.email("Enter a valid business email.").max(254),
  phone: z.string().trim().regex(/^(?:\+91[\s-]?)?[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number, optionally prefixed with +91."),
  city: z.string().trim().min(2, "Enter your city and state.").max(150),
  business: z.enum(businessTypes, { error: "Select your business type." }),
  product: z.enum(productChoices, { error: "Select a material or choose not sure." }),
  type: z.enum(enquiryTypes, { error: "Select an enquiry type." }),
  volume: z.string().trim().max(12).regex(/^(?:\d+(?:\.\d{1,3})?)?$/, "Enter a volume in metric tonnes or leave this blank."),
  message: z.string().trim().min(10, "Describe your requirements in at least 10 characters.").max(2500),
  consent: z.literal(true, { error: "Please consent so we can respond to your enquiry." }),
  website: z.string().max(0),
}).strict()

export type EnquiryFields = Omit<z.infer<typeof enquirySchema>, "consent"> & { consent: boolean }
