// Reviewed against the current business admin and its visible navigation.
export const adminUrl =
  process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001";
export const navigation = [
  ["Home", "home"],
  ["Features", "features"],
  ["How It Works", "how-it-works"],
  ["Integrations", "integrations"],
  ["Website Templates", "templates"],
  ["Pricing", "pricing"],
  ["FAQs", "faqs"],
];
export const pharmacyPlan = {
  name: "Kemisto Complete",
  description: "Every current feature for your pharmacy, in one plan.",
  registrationFee: 500,
  introductoryMonthly: 0,
  introductoryMonths: 6,
  renewalMonthly: 299,
  promotion: {
    headline: "First 6 months subscription free",
    eligibility: "For the first 1,000 stores only.",
    terms:
      "Register now to take advantage of this offer. It may be withdrawn for new registrations. A one-time registration fee of INR 500 per branch applies; eligibility is confirmed during onboarding.",
  },
  features: [
    "Professional pharmacy website and Kemisto subdomain",
    "12 light and dark website templates",
    "Store photo and custom branding",
    "Weekly hours and store location",
    "Searchable medicine availability",
    "Add, edit and delete medicines",
    "CSV stock import and export",
    "Drug licences and pharmacist profiles",
    "Branded QR downloads and printing",
    "Website publishing and stock timestamps",
    "Staff accounts with role-based access",
    "Multiple pharmacy branch management",
  ],
};
export const templates = [
  {
    name: "Emerald Healthcare",
    tone: "#277852",
    background: "#ffffff",
    mode: "light",
    style: "emerald",
    description: "A green header with clear stock listings.",
  },
  {
    name: "Clinical Blue",
    tone: "#28649a",
    background: "#ffffff",
    mode: "light",
    style: "clinical",
    description: "Blue accents and a structured pharmacy profile.",
  },
  {
    name: "Premium Teal",
    tone: "#17666a",
    background: "#ffffff",
    mode: "light",
    style: "teal",
    description: "A deep teal introduction with generous spacing.",
  },
  {
    name: "Modern Purple",
    tone: "#75548f",
    background: "#ffffff",
    mode: "light",
    style: "purple",
    description: "A lavender welcome panel and compact catalogue.",
  },
  {
    name: "Minimal Navy",
    tone: "#273f59",
    background: "#ffffff",
    mode: "light",
    style: "navy",
    description: "A simple centred introduction and white catalogue.",
  },
  {
    name: "Natural Olive",
    tone: "#626b39",
    background: "#ffffff",
    mode: "light",
    style: "olive",
    description: "Warm cream panels and olive typography.",
  },
  {
    name: "Midnight Blue",
    tone: "#9cc8ff",
    background: "#101b2b",
    mode: "dark",
    style: "midnight",
    description:
      "A midnight canvas, pale blue accents and a photo-first introduction.",
  },
  {
    name: "Forest After Dark",
    tone: "#a8d5b0",
    background: "#14201b",
    mode: "dark",
    style: "forest-night",
    description:
      "Deep forest surfaces with soft sage details and a framed store photo.",
  },
  {
    name: "Plum Night",
    tone: "#dab2ec",
    background: "#241b2c",
    mode: "dark",
    style: "plum-night",
    description: "Rich plum, lilac accents and an editorial introduction.",
  },
  {
    name: "Warm Sand",
    tone: "#84532f",
    background: "#fcf8f1",
    mode: "light",
    style: "sand",
    description: "Warm paper tones, generous spacing and a centred welcome.",
  },
  {
    name: "Coastal Sky",
    tone: "#17627e",
    background: "#f7fbfd",
    mode: "light",
    style: "coastal",
    description: "Airy blue surfaces with a structured, photo-led layout.",
  },
  {
    name: "Slate Studio",
    tone: "#465563",
    background: "#f8fafc",
    mode: "light",
    style: "slate",
    description: "Neutral slate, crisp typography and a compact introduction.",
  },
];
export const faqs = [
  [
    "What is Kemisto?",
    "Kemisto gives your pharmacy a public website and a business workspace for medicine stock, store information, licence details, pharmacist profiles, staff and branches. Customers can check availability and contact your store.",
  ],
  [
    "Do I need technical knowledge to create a website?",
    "No coding is needed. Create a business account, complete your store profile, choose one of 12 templates, add stock and publish. Preview your website before publishing.",
  ],
  [
    "Can I add and edit medicines myself?",
    "Yes. Owners and Managers can add, edit and delete medicines, including the stock code, pack size, quantity and price. Search and availability filters help you find records. You can also export stock as CSV.",
  ],
  [
    "Can I connect my existing billing software?",
    "Billing-software connectors and the Windows Sync Agent remain planned. The inventory connection menu is currently hidden. For now, add medicines manually or import a CSV stock report; automatic billing-software updates are not available.",
  ],
  [
    "Can I upload medicine stock using Excel?",
    "Save your Excel stock report as CSV UTF-8 first. Direct .xlsx uploads are not supported. The admin accepts CSV files up to 1 MB and 10,000 rows, validates them, and shows a preview before import. Matching stock codes are updated and new medicines are added.",
  ],
  [
    "Do I need to change my current billing software?",
    "No. Keep using it for billing and export a stock report as CSV UTF-8 for Kemisto. Automatic connections depend on future software-specific implementations.",
  ],
  [
    "Can I use my own domain name?",
    "Custom domains are marked Coming soon in Website & profile. Use your Kemisto subdomain for now. Owners can change that address, with automatic availability checks and another check when saving. Reprint your QR materials after an address change.",
  ],
  [
    "Can customers purchase medicines through my website?",
    "The current website is for stock enquiries and pharmacy information. It has no medicine checkout, online payment or ordering flow. Customers should contact the pharmacy to confirm availability and supply.",
  ],
  [
    "How frequently is medicine stock updated?",
    "Your website reflects saved medicine changes and completed CSV imports. There is no scheduled billing-software connection in the current workspace. Customers can see the inventory update timestamp.",
  ],
  [
    "How do I download or print my pharmacy QR code?",
    "Open Website > QR codes for the selected branch. Owners and Managers can save the heading, instructions and phone visibility. Published, unsuspended stores can download PNG or SVG files for the code or counter display, and print A5 or A4. Save a PDF through the browser print dialog. Viewers can export a saved display.",
  ],
  [
    "Can I add a store photo, hours and location?",
    "Each branch can have a JPG, PNG or WebP photo up to 2 MB. Set weekly hours in IST, including closed days, 24-hour opening, split shifts and overnight hours. Save a location pin using browser permission or manual coordinates; visitors can open the store map link.",
  ],
  [
    "Is my pharmacy’s business data secure?",
    "The workspace requires a business login. Server-side checks restrict access to the signed-in business and assigned role, and prevent conflicting updates from silently overwriting changes. Password changes revoke other sessions. Use HTTPS in production; protection also depends on deployment and operational setup.",
  ],
  [
    "Can I display multiple drug licences and pharmacists?",
    "Add multiple licence records and pharmacist profiles, including photographs and registration information. Visibility controls let you choose which records appear on the public website.",
  ],
  [
    "Does Kemisto guarantee regulatory compliance?",
    "No. Kemisto helps organise and publish pharmacy information. Requirements may vary by state and pharmacy category. Store owners remain responsible for checking the rules that apply to their business.",
  ],
  [
    "Can I manage multiple pharmacy branches?",
    "Owners can add branches and switch between authorised pharmacies from the top bar. Each branch has its own website address, stock, profile, hours, photo, location and QR display.",
  ],
  [
    "Can my team help manage the store?",
    "Owners can invite Managers and Viewers. Managers can maintain permitted store information and stock; Viewers have read-only access and can export saved QR materials. Invitation and recovery emails depend on configured email delivery.",
  ],
];
