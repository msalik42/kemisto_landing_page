export const navigation = [
  ["Home", "home"],
  ["Features", "features"],
  ["How It Works", "how-it-works"],
  ["Integrations", "integrations"],
  ["Website Templates", "templates"],
  ["Pricing", "pricing"],
  ["FAQs", "faqs"],
];
export const plans = [
  {
    name: "Starter",
    year: 999,
    month: 99,
    description: "A professional home for your pharmacy.",
    features: [
      "Professional pharmacy website",
      "Kemisto subdomain",
      "Drug licence information",
      "Pharmacist profiles",
      "Excel / CSV inventory upload",
      "Printable QR code",
      "Mobile-friendly design",
    ],
  },
  {
    name: "Professional",
    year: 1999,
    month: 199,
    description: "Your pharmacy, always up to date.",
    features: [
      "Everything in Starter",
      "Stock sync with supported software¹",
      "Premium website templates",
      "Custom branding",
      "Inventory update reminders",
      "Website analytics",
      "Priority support",
    ],
  },
  {
    name: "Business",
    year: 3999,
    month: 399,
    description: "More control. More room to grow.",
    features: [
      "Everything in Professional",
      "Custom domain connection",
      "Advanced reporting",
      "Multiple staff accounts",
      "Extended customisation",
      "Priority onboarding",
    ],
  },
];
export const templates = [
  {
    name: "Emerald Healthcare",
    tone: "#047857",
    style: "emerald",
    description:
      "A green masthead opens onto a pale storefront panel. The medicine search sits just below the introduction.",
  },
  {
    name: "Clinical Blue",
    tone: "#245ea2",
    style: "clinical",
    description:
      "A slim blue rule marks the top of the page. An illustrated panel leads into your medicine list.",
  },
  {
    name: "Premium Teal",
    tone: "#0f686d",
    style: "teal",
    description:
      "A deep teal welcome panel frames a high-contrast medicine search button.",
  },
  {
    name: "Modern Purple",
    tone: "#7553a0",
    style: "purple",
    description:
      "An inset lavender panel gives the welcome message its own space above the stock list.",
  },
  {
    name: "Minimal Navy",
    tone: "#20354f",
    style: "navy",
    description:
      "A centred headline and open white space lead straight to medicine availability.",
  },
  {
    name: "Natural Olive",
    tone: "#626c39",
    style: "olive",
    description:
      "Soft olive shelves and a warm, cream header give your neighbourhood pharmacy a familiar feel.",
  },
];
export const faqs = [
  [
    "What is Kemisto?",
    "Kemisto is a pharmacy website and inventory synchronisation platform designed for Indian medical stores. It brings your store profile, medicine availability and pharmacy disclosures together on one website.",
  ],
  [
    "Do I need technical knowledge to create a website?",
    "No coding is required. Choose a template, complete your pharmacy profile and preview your website before publishing.",
  ],
  [
    "Can I connect my existing billing software?",
    "The planned Windows Sync Agent will support selected billing applications. All integrations on this demonstration are marked with their current status; none is presented as a live connection.",
  ],
  [
    "Can I upload medicine stock using Excel?",
    "Excel and CSV import are planned product capabilities. This landing page demonstrates the import experience; production parsing, validation and storage require backend implementation.",
  ],
  [
    "Do I need to change my current billing software?",
    "No. Kemisto is designed to work alongside your existing billing workflow. Connection availability will depend on your software and version.",
  ],
  [
    "Can I use my own domain name?",
    "Custom domain connection is included in the illustrative Business plan. Production domain verification and DNS provisioning are still required.",
  ],
  [
    "Can customers purchase medicines through my website?",
    "This demonstration is an availability and information website, with no checkout or medicine ordering. Availability is illustrative, not medical advice or a guarantee of supply.",
  ],
  [
    "How frequently is medicine stock updated?",
    "Uploaded stock reflects your most recent import. Automatic updates will depend on the connected software, agent settings and connection status. A visible timestamp helps customers understand freshness.",
  ],
  [
    "Is my pharmacy’s business data secure?",
    "Production security requires authenticated access, encrypted transport, access controls, backups and a published privacy policy. This demonstration does not upload or store pharmacy business data.",
  ],
  [
    "Can I display multiple drug licences and pharmacists?",
    "The proposed disclosure model supports configurable repeatable licence and pharmacist fields, so your public profile can reflect your pharmacy category.",
  ],
  [
    "Does Kemisto guarantee regulatory compliance?",
    "No. Kemisto helps organise and publish pharmacy information. Disclosure requirements may vary by state and pharmacy category; store owners remain responsible for verifying applicable obligations.",
  ],
  [
    "Can I manage multiple pharmacy branches?",
    "Multi-branch workflows can be discussed for pharmacy chains. Branch administration and commercial terms require a separate implementation and agreement.",
  ],
];
