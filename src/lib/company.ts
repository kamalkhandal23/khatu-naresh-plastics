export const company = {
  name: "Sri Khatu Naresh Plastics LLP",
  email: "info@srikhatunareshplastics.in",
  site: "https://srikhatunareshplastics.in",
  location: "Ranchi, Jharkhand, India",
}

export const products = [
  { id: "pp", slug: "recycled-pp-granules", name: "Recycled PP Granules", short: "Recycled PP", code: "PP / 01", description: "Polypropylene-based recycled granules for suitable moulding, packaging and industrial component applications.", uses: ["Injection moulding", "Packaging products", "Plastic components"], quality: "Discuss flow behaviour, contamination limits and colour expectations alongside your moulding process and part design." },
  { id: "hdpe", slug: "recycled-hdpe-granules", name: "Recycled HDPE Granules", short: "Recycled HDPE", code: "HDPE / 02", description: "Recycled high-density polyethylene for suitable container, pipe and construction product applications.", uses: ["Plastic containers", "Suitable non-pressure pipe applications", "Construction products"], quality: "Discuss the intended extrusion or moulding process, application requirements and acceptance tests before selecting a material." },
  { id: "custom", slug: "customised-polymer-grades", name: "Customised Polymer Grades", short: "Customised Grades", code: "CUSTOM / 03", description: "Customer-specific recycled polymer solutions developed around the application, processing conditions and intended performance.", uses: ["Application-led material selection", "Customer-defined processing requirements", "Sample and trial evaluation"], quality: "Share your existing material, processing method and measurable acceptance criteria. Evaluate a sample before committing to a production run." },
]

export const stages = [
  ["Procurement", "Source suitable plastic waste from collectors, aggregators and industrial scrap suppliers."],
  ["Sorting", "Separate materials by polymer type and processing requirements."],
  ["Washing", "Remove dirt and unwanted contaminants before further processing."],
  ["Shredding", "Reduce sorted material into flakes for more uniform handling."],
  ["Drying", "Reduce moisture to prepare the material for controlled extrusion."],
  ["Extrusion", "Process suitable flakes through extrusion and granulation."],
  ["Quality Inspection", "Evaluate material against the relevant process and customer requirements."],
  ["Packaging", "Prepare and package the recycled granules for industrial supply."],
  ["Distribution", "Coordinate supply to manufacturers, distributors and industrial customers."],
]

export const industry = [
  ["Plastic Product Manufacturers", "Explore recovered polymers for suitable industrial components and plastic products."],
  ["Injection Moulding Companies", "Consider flow behaviour and part requirements when selecting a polymer for moulding trials."],
  ["Packaging Industry", "Discuss material options for suitable packaging applications. Food-contact suitability is not implied."],
  ["Pipe Manufacturers", "Discuss recycled HDPE for suitable non-pressure pipe applications. Pressure ratings are not implied."],
  ["Construction Materials", "Assess recycled polymer options against the requirements of your construction product."],
  ["Industrial Distributors", "Discuss bulk availability and long-term B2B supply relationships."],
]

export const quality = [
  ["Contamination Control", "Sorting and cleaning reduce foreign materials that could cause defects or interruptions during processing."],
  ["Moisture Management", "Drying helps manage residual moisture that can affect surface finish and processing."],
  ["Melt-Flow Consistency", "Flow behaviour helps determine whether a material is a candidate for a given process."],
  ["Batch Testing", "Batch evaluation gives manufacturers a basis for comparing the material with agreed requirements."],
  ["Customer Specifications", "Acceptance criteria should reflect the part, processing method and intended use."],
  ["Controlled Material Processing", "Consistent preparation and process controls reduce avoidable variation between material lots."],
]

export const loop = [
  ["Plastic Waste", "Discarded PP and HDPE are potential feedstocks when they can be separated and responsibly processed."],
  ["Resource Recovery", "Collectors and aggregators recover usable material from the waste stream."],
  ["Recycling", "Sorting, washing and controlled processing prepare the material for its next use."],
  ["Recycled Granules", "Extrusion and granulation turn suitable flakes into feedstock for industrial customers."],
  ["Industrial Manufacturing", "Manufacturers evaluate recycled polymers for suitable processing and product applications."],
  ["Material Reuse", "Recovered materials re-enter the value chain rather than ending their useful life after one application."],
]

export const roadmap = [
  ["Manufacturing Establishment", "Site, plant and utility development."],
  ["Commissioning & Readiness", "Trials, training and quality system preparation."],
  ["Commercial Production", "Customer development, material recovery and recurring supply."],
  ["Regional Expansion", "Capacity development, employment and wider supply relationships."],
]

export const faq = [
  ["What products does Sri Khatu Naresh Plastics LLP offer?", "Our catalogue covers recycled PP granules, recycled HDPE granules and customised polymer grades."],
  ["What are recycled PP granules?", "They are polypropylene-based pellets made from recovered plastic and intended for suitable industrial processing."],
  ["What are recycled HDPE granules?", "They are high-density polyethylene pellets made from recovered material for suitable industrial use."],
  ["Which industries can use recycled polymer materials?", "Potential users include moulders, packaging manufacturers, pipe and construction product makers, and industrial distributors. Suitability depends on the application."],
  ["Are customised polymer grades available?", "Share your requirements so we can discuss the material selection and trial process."],
  ["How are recycled plastic granules manufactured?", "Suitable waste is sourced, sorted, washed, shredded and dried before extrusion and granulation. The resulting material is inspected and prepared for supply."],
  ["What quality parameters are considered during processing?", "Key considerations include contamination, moisture, melt flow, batch evaluation and customer specifications."],
  ["Can manufacturers enquire about bulk supply?", "Yes. Include the polymer family, intended application, monthly volume and destination in your enquiry."],
  ["Can businesses request material samples?", "Yes. Tell us what you intend to make and what you need to evaluate. Sample availability can be confirmed directly."],
  ["How can plastic waste suppliers contact the company?", "Email us with the material type, source, location and approximate volume, or use the Plastic Waste Supply enquiry option."],
  ["Where is Sri Khatu Naresh Plastics LLP located?", "The company is based in Ranchi, Jharkhand, India."],
  ["How can I discuss my industrial material requirements?", "Use the contact page or email the official address with your application, process and required supply volumes."],
]

export const pages = {
  about: ["About Us", "Building value through responsible manufacturing.", "A Ranchi-based recycling enterprise focused on converting recovered PP and HDPE into industrial raw materials."],
  products: ["Our Products", "Recycled materials. Engineered for application.", "Explore recycled PP, HDPE and application-led polymer solutions for industrial manufacturing."],
  manufacturing: ["Manufacturing Process", "Nine stages. One circular journey.", "Follow the planned manufacturing workflow, from structured procurement to industrial supply."],
  quality: ["Quality Assurance", "Consistency is the standard we work towards.", "Understand the material and process considerations that guide our approach to quality."],
  industries: ["Industries We Serve", "Materials for the industries that build tomorrow.", "Explore where recycled polymers may fit in industrial production, subject to application requirements."],
  sustainability: ["Sustainability", "The future is circular.", "Recovering useful material, extending its life and helping it re-enter industrial value chains."],
  contact: ["Contact Us", "Let’s create industrial value together.", "Discuss recycled polymers, bulk supply, plastic waste procurement or a long-term business partnership."],
  "privacy-policy": ["Privacy Policy", "Privacy policy.", "How information shared through a business enquiry is handled."],
  "terms-and-conditions": ["Terms & Conditions", "Terms & conditions.", "The terms for using this informational website and discussing industrial materials."],
}

export const productUrl = (slug: string) => `/products/${slug}`
