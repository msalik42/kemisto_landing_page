"use client";
import Link from "next/link";
import { Localized } from "./language";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cross,
  Database,
  FileSpreadsheet,
  Globe,
  Monitor,
  Package,
  ShieldCheck,
  Upload,
  Users,
  Wifi,
  QrCode,
  MapPin,
  Building2,
  Moon,
  Palette,
} from "lucide-react";
import {
  DialogButton,
  DisclosureFields,
  FAQ,
  HeroCopy,
  Pricing,
  TemplateGallery,
  WebsiteAddress,
} from "./interactive";
import { Brand, Eyebrow, QR, SectionTitle, StartLink, Tick } from "./ui";
import Image from "next/image";
import FindMedicineLink from "./find-medicine-link";

export function Hero() {
  return (
    <Localized>
      {
        <section className="shop-hero" id="home">
          <div className="container shop-spread">
            <HeroCopy />
            <figure className="store-plate">
              <div className="store-plate-art">
                <Image
                  src="/pharmacy-front-review.webp"
                  alt="Illustration of LifeCare Medicals, a neighbourhood chemist with a striped awning and stocked shelves"
                  width={1448}
                  height={1086}
                  sizes="(max-width: 900px) 100vw, (max-width: 1280px) 55vw, 680px"
                  unoptimized
                  priority
                />
              </div>
              <figcaption>
                <span>LifeCare Medicals</span>Illustrative pharmacy
              </figcaption>
            </figure>
          </div>
          <div className="container shop-visitor-row">
            <p>
              <MapPin size={19} aria-hidden="true" />
              <span>Looking for a medicine?</span>
            </p>
            <FindMedicineLink />
          </div>
        </section>
      }
    </Localized>
  );
}

export function ProblemSolution() {
  return (
    <Localized>
      {
        <section className="counter-section">
          <div className="container counter-layout">
            <div className="counter-copy">
              <p className="print-label">Stock enquiries</p>
              <h2>“Do you have this medicine?”</h2>
              <p>
                Give customers a place to check before they call. Your website
                puts pack sizes, availability and the last stock update beside
                your store details.
              </p>
              <a className="counter-link" href="#dashboard">
                See how you manage stock <ArrowRight size={16} />
              </a>
            </div>
            <div className="stock-slip">
              <div className="slip-head">
                <span>
                  <Cross size={17} /> LifeCare Medicals
                </span>
                <small>Sample inventory</small>
              </div>
              <table>
                <caption>Example public stock listing</caption>
                <thead>
                  <tr>
                    <th>Medicine</th>
                    <th>Pack</th>
                    <th>Availability</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Paracetamol 500 mg", "10 tablets", "In stock"],
                    ["ORS sachet", "1 sachet", "In stock"],
                    ["Saline nasal drops", "10 ml", "Out of stock"],
                  ].map(([name, pack, status]) => (
                    <tr key={name}>
                      <th>{name}</th>
                      <td>{pack}</td>
                      <td>{status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>Last stock update · 10:42 am</p>
            </div>
          </div>
        </section>
      }
    </Localized>
  );
}

const productChapters = [
  {
    icon: Globe,
    title: "Your pharmacy website",
    description:
      "Give customers your opening hours, directions and contact details in one place.",
    details: [
      "Mobile-friendly website",
      "Editable Kemisto subdomain",
      "12 website designs, including dark themes",
    ],
    href: "#templates",
    link: "Explore the templates",
  },
  {
    icon: Package,
    title: "Your medicine stock",
    description:
      "Add and maintain medicines yourself, or import an existing stock report.",
    details: [
      "Add, edit, delete and search medicines",
      "CSV UTF-8 import and CSV export",
      "Pack sizes, quantities and prices",
    ],
    href: "#integrations",
    link: "See how stock imports work",
  },
  {
    icon: ShieldCheck,
    title: "Your public profile",
    description:
      "Choose which pharmacy and pharmacist details your customers can see.",
    details: [
      "Drug licence and premises details",
      "Registered pharmacist profiles",
      "Choose which records are public",
    ],
    href: "#transparency",
    link: "View disclosure fields",
  },
  {
    icon: QrCode,
    title: "A QR for every branch",
    description:
      "Give customers a counter display that opens the right pharmacy website.",
    details: [
      "Save heading, instructions and phone visibility",
      "Download PNG or SVG",
      "Print A5 or A4; save PDF from the print dialog",
    ],
    href: "#store-qr",
    link: "See QR downloads and printing",
  },
  {
    icon: MapPin,
    title: "Make your store easy to find",
    description:
      "Show your pharmacy as it is, with a real photograph, reliable hours and a map link.",
    details: [
      "Branch photo: JPG, PNG or WebP",
      "Weekly hours, split shifts and overnight closing",
      "Capture or manually enter a location pin",
    ],
    href: "#transparency",
    link: "Explore your public profile",
  },
  {
    icon: Building2,
    title: "Bring your team and branches",
    description:
      "Switch between authorised pharmacies without mixing their stock or public details.",
    details: [
      "Owner, Manager and Viewer roles",
      "Invite staff to the business",
      "Separate branch websites, stock and QR displays",
    ],
    href: "#faqs",
    link: "Read about team access",
  },
];
export function Features() {
  return (
    <Localized>
      {
        <section className="section container product-chapters" id="features">
          <p className="print-label">Inside Kemisto</p>
          <h2>From the counter to the web.</h2>
          <div className="chapter-columns">
            {productChapters.map(({ icon: Icon, ...item }) => (
              <article key={item.title}>
                <Icon size={30} strokeWidth={1.4} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <a href={item.href}>
                  {item.link} <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>
      }
    </Localized>
  );
}

export function HowItWorks() {
  const steps = [
    {
      icon: Cross,
      title: "Register Your Pharmacy",
      text: "Enter your medical store information.",
      preview: (
        <>
          <span className="form-mini-label">Medical store name</span>
          <div className="form-mini-input">
            LifeCare Pharmacy
            <Check size={13} />
          </div>
          <span className="form-mini-label">City</span>
          <div className="form-mini-input">Pune, Maharashtra</div>
        </>
      ),
    },
    {
      icon: ShieldCheck,
      title: "Complete Your Profile",
      text: "Add a store photo, weekly hours, location, licences and pharmacist details.",
      preview: (
        <>
          <div className="step-check">
            <ShieldCheck size={18} />
            <span>
              Drug licence details<b>Added to profile</b>
            </span>
            <Check size={14} />
          </div>
          <div className="step-check">
            <Users size={18} />
            <span>
              Registered pharmacist<b>Profile completed</b>
            </span>
            <Check size={14} />
          </div>
        </>
      ),
    },
    {
      icon: Upload,
      title: "Add or Import Medicines",
      text: "Add medicines individually or upload a validated CSV UTF-8 stock report.",
      preview: (
        <div className="step-upload">
          <FileSpreadsheet size={24} />
          <b>pharmacy-stock.csv</b>
          <span>2,458 sample records</span>
          <div className="progress-track">
            <i />
          </div>
        </div>
      ),
    },
    {
      icon: Globe,
      title: "Publish Your Website",
      text: "Publish your Kemisto address, then download or print your branch QR display.",
      preview: (
        <div className="step-publish">
          <QR small />
          <b>lifecare.kemisto.com</b>
          <span>
            <Check size={12} />
            Ready to publish · Preview
          </span>
        </div>
      ),
    },
  ];
  return (
    <Localized>
      {
        <section className="section container" id="how-it-works">
          <SectionTitle
            label="03 / FOUR STEPS. YOUR OWN WEBSITE."
            title="Go Online in Four Simple Steps"
            description="A straightforward start. A professional result."
          />
          <div className="steps-grid">
            {steps.map((s, i) => (
              <article className="step" key={s.title}>
                <div className="step-number">
                  <span>0{i + 1}</span>
                  <div />
                  <s.icon size={18} />
                </div>
                <div className="step-preview">{s.preview}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>
      }
    </Localized>
  );
}

export function Integrations() {
  return (
    <Localized>
      {
        <section
          className="section integrations-section"
          data-moment="iris-opens"
          id="integrations"
        >
          <div className="container">
            <div className="integration-top">
              <div>
                <Eyebrow>YOUR REPORT. YOUR STOCK. YOUR WEBSITE.</Eyebrow>
                <h2>
                  Keep your billing software.
                  <br />
                  <span>Bring your stock report.</span>
                </h2>
                <p>
                  Export your stock report from Excel as CSV UTF-8. Review the
                  validated rows in Kemisto before adding new medicines or
                  updating matching stock codes.
                </p>
                <p className="integration-honesty">
                  <span className="amber-dot" />
                  CSV import is available. Automatic billing-software
                  connections are planned.
                </p>
              </div>
              <div className="sync-agent">
                <div className="agent-title">
                  <span>
                    <Monitor size={15} />
                    Import stock
                  </span>
                  <span>− &nbsp; □ &nbsp; ×</span>
                </div>
                <div className="agent-body">
                  <div className="agent-status">
                    <span className="round-icon">
                      <Wifi size={19} />
                    </span>
                    <div>
                      <b>Review before you import</b>
                      <small>Sample of the current CSV import workflow</small>
                    </div>
                    <span className="sample-tag">DEMO</span>
                  </div>
                  <dl>
                    <div>
                      <dt>Accepted file</dt>
                      <dd>CSV UTF-8 · up to 1 MB</dd>
                    </div>
                    <div>
                      <dt>Maximum import size</dt>
                      <dd>10,000 medicine rows</dd>
                    </div>
                    <div>
                      <dt>Matching stock codes</dt>
                      <dd>Update existing records</dd>
                    </div>
                  </dl>
                  <div className="agent-footer">
                    <span className="status-dot" />
                    Preview, validate, then import<span>Sample interface</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="integration-grid">
              {[
                {
                  name: "TallyPrime",
                  short: "T",
                  label: "Planned",
                  class: "tally",
                },
                {
                  name: "Marg ERP",
                  short: "marg",
                  label: "Planned",
                  class: "marg",
                },
                {
                  name: "GoFrugal",
                  short: "GO",
                  label: "Planned",
                  class: "gofrugal",
                },
                { name: "BUSY", short: "B", label: "Planned", class: "busy" },
                {
                  name: "RetailGraph",
                  short: "RG",
                  label: "Planned",
                  class: "retail",
                },
                {
                  name: "Microsoft Excel",
                  short: "X",
                  label: "Export as CSV UTF-8",
                  class: "excel",
                },
                {
                  name: "CSV",
                  short: ".csv",
                  label: "Available · validated import",
                  class: "csv",
                },
                {
                  name: "Custom database",
                  short: "DB",
                  label: "On request · Planned",
                  class: "database",
                },
              ].map((t) => (
                <div className="integration-card" key={t.name}>
                  <span className={`integration-letter ${t.class}`}>
                    {t.short}
                  </span>
                  <b>{t.name}</b>
                  <small>{t.label}</small>
                </div>
              ))}
            </div>
            <div className="workflow">
              {[
                [FileSpreadsheet, "CSV stock report"],
                [ShieldCheck, "Validate & preview"],
                [Package, "Saved medicine stock"],
                [Globe, "Pharmacy Website"],
              ].map(([Icon, label], i) => {
                const Component = Icon as typeof Database;
                return (
                  <div className="workflow-part" key={String(label)}>
                    <div>
                      <Component size={21} />
                      <span>{String(label)}</span>
                    </div>
                    {i < 3 && <ArrowRight size={18} />}
                  </div>
                );
              })}
            </div>
            <p className="section-footnote">
              CSV imports are available now. Direct .xlsx uploads, the Windows
              Sync Agent and billing-software connectors are not available in
              the current admin. Software names above describe the roadmap, not
              active partnerships.
            </p>
          </div>
        </section>
      }
    </Localized>
  );
}

export function Templates() {
  return (
    <Localized>
      {
        <section
          className="section container templates-section"
          id="templates"
          aria-labelledby="templates-heading"
        >
          <div className="studio-heading">
            <div className="studio-intro">
              <p className="print-label">Your website, your identity</p>
              <h2 id="templates-heading">
                12+ templates.
                <br />
                <span>Made for your pharmacy.</span>
              </h2>
            </div>
            <p className="studio-description">
              Find a look that feels like your store, from simple light layouts
              to rich dark designs. Your name, colours and pharmacy details make
              it yours.
            </p>
          </div>
          <ul
            className="template-highlights"
            aria-label="Website design features"
          >
            <li>
              <Moon size={19} aria-hidden="true" />
              Light and dark designs
            </li>
            <li>
              <Monitor size={19} aria-hidden="true" />
              Made for every screen
            </li>
            <li>
              <Palette size={19} aria-hidden="true" />
              Your name and colours
            </li>
          </ul>
          <TemplateGallery />
        </section>
      }
    </Localized>
  );
}

export function Dashboard() {
  return (
    <Localized>
      {
        <section className="section dashboard-section" id="dashboard">
          <div className="container">
            <SectionTitle
              label="06 / A CLEARER VIEW OF YOUR DAY"
              title="Manage Everything From One Dashboard"
              description="Switch branches, maintain stock and manage your public pharmacy information from one business workspace."
            />
            <figure className="dashboard-product">
              <Image
                src="/kemisto-medicine-inventory.webp"
                alt="Kemisto business workspace showing pharmacy selection, medicine inventory, stock filters, CSV export and medicine management on a desktop monitor"
                width={1448}
                height={1086}
                loading="lazy"
                decoding="async"
                unoptimized
              />
              <figcaption>
                Medicine inventory in the Kemisto business workspace.
              </figcaption>
            </figure>
          </div>
        </section>
      }
    </Localized>
  );
}

export function StoreQR() {
  return (
    <Localized>
      {
        <section
          className="section container qr-showcase"
          id="store-qr"
          aria-labelledby="store-qr-heading"
        >
          <div className="qr-showcase-heading">
            <div>
              <p className="print-label">Create. Download. Print.</p>
              <h2 id="store-qr-heading">Generate a QR code for your store.</h2>
            </div>
            <div>
              <p>
                Give every branch its own branded counter display. Customers
                scan it to open that store’s medicine availability and contact
                details.
              </p>
              <div className="qr-showcase-capabilities">
                <Tick>A separate QR for each branch</Tick>
                <Tick>Download PNG or SVG</Tick>
                <Tick>Print in A5 or A4</Tick>
              </div>
              <StartLink>Create your store QR</StartLink>
              <p className="qr-showcase-note">
                Publish your store, save your display, then download or print it
                from Website &gt; QR codes.
              </p>
            </div>
          </div>
          <figure className="dashboard-product">
            <Image
              src="/kemisto-qr-code-tools.webp"
              alt="Kemisto QR tools showing branch website details, custom counter display settings and a printable branded QR preview"
              width={1448}
              height={1086}
              loading="lazy"
              decoding="async"
              unoptimized
            />
            <figcaption>
              QR management and counter display preview · Sample pharmacy
            </figcaption>
          </figure>
        </section>
      }
    </Localized>
  );
}

export function Transparency() {
  return (
    <Localized>
      {
        <section
          className="section container transparency-section"
          id="transparency"
        >
          <div className="transparency-copy">
            <h2>
              Designed to Support
              <br />
              Pharmacy Transparency
            </h2>
            <p>
              Make it easier for customers to know your pharmacy, the people
              behind it and the information that matters.
            </p>
            <div className="transparency-points">
              <Tick>Clear, organised public information</Tick>
              <Tick>Inventory timestamps customers can see</Tick>
              <Tick>Choose public licence and pharmacist records</Tick>
            </div>
            <div className="regulatory-note">
              <ShieldCheck size={20} />
              <p>
                Disclosure requirements may vary by state regulations and
                pharmacy category. Kemisto provides publishing assistance and
                does not guarantee legal compliance, government approval or
                certification.
              </p>
            </div>
          </div>
          <DisclosureFields />
        </section>
      }
    </Localized>
  );
}

export function PricingSection() {
  return (
    <Localized>
      {
        <section className="section pricing-section" id="pricing">
          <div className="container">
            <SectionTitle
              label="08 / SMALL PLANS. ROOM TO GROW."
              title="Choose a plan for your pharmacy."
              description="Choose the right start for your pharmacy. Grow at your own pace."
            />
            <Pricing />
          </div>
        </section>
      }
    </Localized>
  );
}
export function AddressSection() {
  return (
    <Localized>
      {
        <section className="section container" id="website-address">
          <WebsiteAddress />
        </section>
      }
    </Localized>
  );
}
export function Testimonials() {
  const examples = [
    {
      quote:
        "Customers can check medicine availability before calling. That means fewer stock enquiries and more time for the people at our counter.",
      store: "Independent pharmacy",
      city: "Pune",
    },
    {
      quote:
        "Our photo, opening hours and map location give customers a clear picture of the store before they visit. It feels like our own website.",
      store: "Neighbourhood medical store",
      city: "Lucknow",
    },
    {
      quote:
        "Each branch has its own stock list and QR display. Our team can keep the details organised from one business workspace.",
      store: "Multi-branch pharmacy",
      city: "Bengaluru",
    },
  ];
  return (
    <Localized>
      {
        <section
          className="section container testimonial-section"
          id="stories"
          aria-labelledby="stories-heading"
        >
          <p className="print-label">Illustrative stories</p>
          <h2 id="stories-heading">From pharmacy owners</h2>
          <p className="testimonial-disclosure">
            Fictional examples to illustrate the product. These are not real
            customer testimonials.
          </p>
          <div className="sample-testimonials">
            {examples.map((example) => (
              <figure className="sample-testimonial" key={example.store}>
                <span className="sample-story-label">Fictional example</span>
                <blockquote>
                  <p>“{example.quote}”</p>
                </blockquote>
                <figcaption>
                  <span className="sample-story-icon" aria-hidden="true">
                    <Building2 size={20} />
                  </span>
                  <span>
                    <strong>{example.store}</strong>
                    <span className="sample-story-city">
                      Sample profile · {example.city}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      }
    </Localized>
  );
}
export function FAQSection() {
  return (
    <Localized>
      {
        <section className="section faq-section" id="faqs">
          <div className="container faq-layout">
            <div>
              <h2>Questions from pharmacy owners.</h2>
              <p>
                Everything else you’d like to know about taking your pharmacy
                online.
              </p>
              <DialogButton
                kind="signup"
                title="Tell us about your pharmacy."
                className="text-button"
              >
                Still have a question?
                <ArrowUpRight size={16} />
              </DialogButton>
            </div>
            <FAQ />
          </div>
        </section>
      }
    </Localized>
  );
}

export function FinalCTA() {
  return (
    <Localized>
      {
        <section
          className="container final-cta"
          aria-labelledby="final-cta-heading"
        >
          <div className="final-cta-copy">
            <p className="print-label">A digital home for your pharmacy</p>
            <h2 id="final-cta-heading">
              Take Your Medical Store
              <br />
              <span>Online Today.</span>
            </h2>
            <p>
              Create your professional pharmacy website and make your medicine
              availability accessible to customers.
            </p>
            <div className="hero-buttons">
              <StartLink>Get Started Now</StartLink>
            </div>
          </div>
          <ul
            className="cta-benefits"
            aria-label="Included with your pharmacy website"
          >
            <li>
              <Check size={17} aria-hidden="true" />
              No coding required
            </li>
            <li>
              <Check size={17} aria-hidden="true" />
              Mobile-friendly website
            </li>
            <li>
              <Check size={17} aria-hidden="true" />
              Your store’s branded QR
            </li>
          </ul>
        </section>
      }
    </Localized>
  );
}

export function Footer({ homePage = true }: { homePage?: boolean } = {}) {
  const groups = [
    {
      name: "Product",
      links: [
        ["Features", "features"],
        ["Website Templates", "templates"],
        ["QR Codes", "store-qr"],
        ["Inventory Management", "features"],
        ["Integrations", "integrations"],
        ["Pricing", "pricing"],
      ],
    },
    {
      name: "Company",
      links: [
        ["About Us", "about"],
        ["Contact", "contact"],
        ["Careers", "careers"],
        ["Become a Partner", "partners"],
      ],
    },
    {
      name: "Resources",
      links: [
        ["Help Centre", "help"],
        ["Documentation", "docs"],
        ["FAQs", "faqs"],
        ["Blog", "blog"],
      ],
    },
    {
      name: "Legal",
      links: [
        ["Privacy Policy", "privacy"],
        ["Terms and Conditions", "terms"],
        ["Refund Policy", "refund"],
        ["Disclaimer", "disclaimer"],
      ],
    },
  ];
  const messages: Record<string, string> = {
    about:
      "Kemisto provides a business workspace and public websites for Indian pharmacies, with stock management, CSV imports, branch profiles, team access and printable QR displays. Previews on this page use illustrative data.",
    contact:
      "This landing page does not submit sales enquiries. Open the business workspace to create an account or manage your pharmacy. A public contact channel has not been configured here.",
    careers: "No open positions have been published in this demonstration.",
    help: "The live help centre is in preparation. The FAQs on this page explain current capabilities and planned functionality.",
    docs: "Documentation for setup, inventory import, supported connections and publishing will be available with the live platform.",
    blog: "Articles and pharmacy product updates will be published here when available.",
    privacy:
      "Partner applications store the contact details, location and work information you submit so Kemisto can review your application and contact you about interviews. Your language preference is saved in your browser. Hosting providers may log requests.",
    terms:
      "This is a demonstration website. Prices, capabilities and plans are illustrative, with no commercial offer or contract formed. Final terms must be supplied before a commercial launch.",
    refund:
      "No payments are collected on this demonstration. A refund policy and payment terms must be provided before subscriptions are sold.",
    disclaimer:
      "Sample medicine availability, profiles, timestamps and licence information are illustrative. Kemisto does not provide medical advice, guarantee stock availability or guarantee regulatory compliance.",
  };
  return (
    <Localized>
      {
        <footer className="site-footer container">
          <div className="footer-top">
            <div className="footer-brand">
              <Brand homePage={homePage} />
              <p>
                A digital home for your pharmacy.
                <br />A simpler way to stay connected.
              </p>
              <span className="made-in">
                <span className="india-mark">
                  <i />
                  <i />
                  <i />
                </span>
                Built for Indian pharmacies.
              </span>
            </div>
            {groups.map((g) => (
              <div className="footer-column" key={g.name}>
                <h3>{g.name}</h3>
                {g.links.map(([label, id]) =>
                  [
                    "features",
                    "templates",
                    "store-qr",
                    "integrations",
                    "pricing",
                    "faqs",
                  ].includes(id) ? (
                    <a
                      href={`${homePage ? "" : "/"}#${id}`}
                      key={`${g.name}:${label}`}
                    >
                      {label}
                    </a>
                  ) : id === "partners" ? (
                    <Link href="/become-a-partner" key={`${g.name}:${label}`}>
                      {label}
                    </Link>
                  ) : (
                    <DialogButton
                      kind="info"
                      title={label}
                      detail={messages[id]}
                      className="footer-link"
                      key={`${g.name}:${label}`}
                    >
                      {label}
                    </DialogButton>
                  ),
                )}
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Kemisto.com. All rights reserved.
            </span>

            <a href={homePage ? "#home" : "#main-content"}>
              Back to top
              <ArrowUpRight size={14} />
            </a>
          </div>
        </footer>
      }
    </Localized>
  );
}
