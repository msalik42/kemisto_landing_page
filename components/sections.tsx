import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  CircleCheck,
  Cloud,
  Cross,
  Database,
  FileSpreadsheet,
  Globe,
  LayoutDashboard,
  Monitor,
  Package,
  Pill,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Upload,
  Users,
  Wifi,
} from "lucide-react";
import {
  DemoButton,
  DisclosureFields,
  DownloadQR,
  FAQ,
  HeroCopy,
  Pricing,
  TemplateGallery,
  WebsiteAddress,
} from "./interactive";
import {
  Brand,
  BrowserBar,
  Eyebrow,
  PharmacyPreview,
  PhonePreview,
  QR,
  SectionTitle,
  StartLink,
  Tick,
} from "./ui";
import Image from "next/image";

export function Hero() {
  return (
    <section className="shop-hero" id="home">
      <div className="container shop-spread">
        <HeroCopy />
        <figure className="store-plate">
          <Image
            src="/pharmacy-front.svg"
            alt="Illustration of LifeCare Medicals, a neighbourhood chemist with a striped awning and stocked shelves"
            width={620}
            height={456}
            priority
          />
          <figcaption>
            <span>LifeCare Medicals</span>Illustrative pharmacy
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function ProblemSolution() {
  return (
    <section className="counter-section">
      <div className="container counter-layout">
        <div className="counter-copy">
          <p className="print-label">Stock enquiries</p>
          <h2 data-moment="word-highlight">“Do you have this medicine?”</h2>
          <p>
            Give customers a place to check before they call. Your website puts
            pack sizes, availability and the last stock update beside your store
            details.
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
      "Custom domain or Kemisto address",
      "Printable counter QR code",
    ],
    href: "#templates",
    link: "Explore the templates",
  },
  {
    icon: Package,
    title: "Your medicine stock",
    description:
      "Publish a searchable stock list from the reports you already have at the counter.",
    details: [
      "Search by medicine name",
      "Excel and CSV imports",
      "Billing software sync roadmap",
    ],
    href: "#integrations",
    link: "See inventory connections",
  },
  {
    icon: ShieldCheck,
    title: "Your public profile",
    description:
      "Choose which pharmacy and pharmacist details your customers can see.",
    details: [
      "Drug licence and premises details",
      "Registered pharmacist profiles",
      "Information update reminders",
    ],
    href: "#transparency",
    link: "View disclosure fields",
  },
];
export function Features() {
  return (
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
      text: "Add your drug licence and registered pharmacist information.",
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
      title: "Upload or Connect Inventory",
      text: "Import Excel/CSV files or connect supported billing software.",
      preview: (
        <div className="step-upload">
          <FileSpreadsheet size={24} />
          <b>pharmacy-stock.xlsx</b>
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
      text: "Get your pharmacy website URL and printable QR code.",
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
  );
}

export function Integrations() {
  return (
    <section
      className="section integrations-section"
      data-moment="iris-opens"
      id="integrations"
    >
      <div className="container">
        <div className="integration-top">
          <div>
            <Eyebrow>KEEP WHAT WORKS. CONNECT WHAT’S NEXT.</Eyebrow>
            <h2>
              Your Existing Billing Software.
              <br />
              <span>Connected.</span>
            </h2>
            <p>
              Keep using the billing software you already know. Kemisto brings
              supported inventory information to your website.
            </p>
            <p className="integration-honesty">
              <span className="amber-dot" />
              Integration roadmap · Connections are not live in this demo.
            </p>
          </div>
          <div className="sync-agent">
            <div className="agent-title">
              <span>
                <Monitor size={15} />
                Kemisto Sync Agent
              </span>
              <span>− &nbsp; □ &nbsp; ×</span>
            </div>
            <div className="agent-body">
              <div className="agent-status">
                <span className="round-icon">
                  <Wifi size={19} />
                </span>
                <div>
                  <b>Connected to your pharmacy</b>
                  <small>Illustrative Windows agent interface</small>
                </div>
                <span className="sample-tag">DEMO</span>
              </div>
              <dl>
                <div>
                  <dt>Last successful sync</dt>
                  <dd>Today, 10:42 AM</dd>
                </div>
                <div>
                  <dt>Medicine records synchronised</dt>
                  <dd>2,458 records</dd>
                </div>
                <div>
                  <dt>Automatic sync</dt>
                  <dd>
                    Every 15 minutes <span className="static-toggle" />
                  </dd>
                </div>
              </dl>
              <div className="agent-footer">
                <span className="status-dot" />
                Sample connection status<span>v1.0 preview</span>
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
              label: "Import preview",
              class: "excel",
            },
            {
              name: "CSV",
              short: ".csv",
              label: "Import preview",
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
              <span className={`integration-letter ${t.class}`}>{t.short}</span>
              <b>{t.name}</b>
              <small>{t.label}</small>
            </div>
          ))}
        </div>
        <div className="workflow">
          {[
            [Database, "Billing Software"],
            [RefreshCw, "Kemisto Sync Agent"],
            [Cloud, "Kemisto Cloud"],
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
          Roadmap illustration. Import and connection availability will be
          confirmed by software and version at onboarding.
        </p>
      </div>
    </section>
  );
}

export function Templates() {
  return (
    <section
      className="section container templates-section"
      id="templates"
      aria-labelledby="templates-heading"
    >
      <div className="studio-heading">
        <div>
          <span className="studio-kicker">Website templates</span>
          <h2 id="templates-heading">
            A website to suit
            <br />
            your medical store.
          </h2>
        </div>
        <p>
          Find the look that suits your store.
          <br />
          We take care of how it works on every screen.
        </p>
      </div>
      <TemplateGallery />
    </section>
  );
}

export function Dashboard() {
  return (
    <section className="section dashboard-section" id="dashboard">
      <div className="container">
        <SectionTitle
          label="06 / A CLEARER VIEW OF YOUR DAY"
          title="Manage Everything From One Dashboard"
          description="Your website, stock, pharmacy details and activity. Finally, on the same page."
        />
        <div className="dashboard-frame">
          <BrowserBar address="app.kemisto.com/dashboard" />
          <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
              <div className="dashboard-brand">
                <Cross size={21} />
                kemisto
              </div>
              <span className="sidebar-label">WORKSPACE PREVIEW</span>
              {[
                [LayoutDashboard, "Overview"],
                [Globe, "My website"],
                [Pill, "Medicine inventory"],
                [RefreshCw, "Stock sync"],
                [ShieldCheck, "Pharmacy details"],
                [Users, "Pharmacists"],
                [Activity, "Analytics"],
                [Settings2, "Settings"],
              ].map(([Icon, label], i) => {
                const Component = Icon as typeof Globe;
                return (
                  <div
                    className={`sidebar-item ${i === 0 ? "selected" : ""}`}
                    key={String(label)}
                  >
                    <Component size={15} />
                    {String(label)}
                  </div>
                );
              })}
              <div className="sidebar-store">
                <span className="store-avatar">LP</span>
                <span>
                  <b>LifeCare Pharmacy</b>
                  <small>Pune, Maharashtra</small>
                </span>
              </div>
            </aside>
            <div className="dashboard-main">
              <div className="dashboard-topline">
                <span>
                  Workspace / <b>Overview</b>
                </span>
                <span>
                  <span className="status-dot" />
                  Website published · Demo{" "}
                  <span className="store-avatar">AP</span>
                </span>
              </div>
              <div className="dashboard-heading">
                <div>
                  <h3>A good day to care, LifeCare.</h3>
                  <p>Here’s what’s happening with your pharmacy today.</p>
                </div>
                <DemoButton className="button secondary compact">
                  View website
                  <ArrowUpRight size={13} />
                </DemoButton>
              </div>
              <div className="dashboard-stats">
                {[
                  ["Total medicines", "2,458", "In your inventory", Package],
                  ["In stock", "2,312", "94% of inventory", Pill],
                  ["Out of stock", "146", "Review availability", Bell],
                  [
                    "Last inventory sync",
                    "10:42 AM",
                    "Sample sync completed",
                    RefreshCw,
                  ],
                ].map(([label, value, sub, Icon], i) => {
                  const Component = Icon as typeof Globe;
                  return (
                    <div className="stat" key={String(label)}>
                      <span>
                        {String(label)}
                        <Component size={15} />
                      </span>
                      <strong>{String(value)}</strong>
                      <small className={i === 1 ? "green-text" : ""}>
                        {String(sub)}
                      </small>
                    </div>
                  );
                })}
              </div>
              <div className="dashboard-middle">
                <div className="analytics-panel">
                  <div className="panel-heading">
                    <b>Website visits</b>
                    <span>Last 7 days · Sample</span>
                  </div>
                  <div className="analytics-number">
                    248 <span>Illustrative visits</span>
                  </div>
                  <div
                    className="chart"
                    role="img"
                    aria-label="Sample website visits: Monday 22, Tuesday 31, Wednesday 26, Thursday 43, Friday 35, Saturday 52, Sunday 39. Total 248."
                  >
                    <div className="chart-bars">
                      {[22, 31, 26, 43, 35, 52, 39].map((v, i) => (
                        <div key={i}>
                          <span style={{ height: `${v * 1.7}px` }} />
                          <small>
                            {
                              ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][
                                i
                              ]
                            }
                          </small>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="profile-status">
                  <div className="panel-heading">
                    <b>Pharmacy profile</b>
                    <span>Preview</span>
                  </div>
                  {[
                    ["Drug licence details", "Information added", ShieldCheck],
                    ["Registered pharmacist", "A. Patil · B.Pharm", Users],
                    ["Website status", "Published · Sample", Globe],
                  ].map(([label, sub, Icon]) => {
                    const Component = Icon as typeof Globe;
                    return (
                      <div className="profile-status-row" key={String(label)}>
                        <Component size={16} />
                        <span>
                          <b>{String(label)}</b>
                          <small>{String(sub)}</small>
                        </span>
                        <CircleCheck size={14} />
                      </div>
                    );
                  })}
                  <div className="dashboard-qr">
                    <QR small />
                    <span>
                      <b>Your pharmacy QR</b>
                      <small>Illustrative · Not scannable</small>
                    </span>
                  </div>
                  <DownloadQR />
                </div>
              </div>
              <div className="activity-panel">
                <div className="panel-heading">
                  <b>Recent sync activity</b>
                  <span>Sample activity log</span>
                </div>
                <div className="activity-row">
                  <span className="check-circle">
                    <Check size={12} />
                  </span>
                  <span>
                    <b>Inventory synchronisation completed</b>
                    <small>2,458 medicine records processed</small>
                  </span>
                  <span>Today, 10:42 AM</span>
                  <span className="success-tag">Completed</span>
                </div>
                <div className="activity-row">
                  <span className="check-circle">
                    <Check size={12} />
                  </span>
                  <span>
                    <b>Website availability refreshed</b>
                    <small>Public inventory updated from sample stock</small>
                  </span>
                  <span>Today, 10:43 AM</span>
                  <span className="success-tag">Published</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="section-footnote">
          A real interface design with illustrative data. Account management,
          publishing and analytics are not connected.
        </p>
      </div>
    </section>
  );
}

export function Transparency() {
  return (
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
          Make it easier for customers to know your pharmacy, the people behind
          it and the information that matters.
        </p>
        <div className="transparency-points">
          <Tick>Clear, organised public information</Tick>
          <Tick>Inventory timestamps customers can see</Tick>
          <Tick>Disclosure fields you can configure</Tick>
        </div>
        <div className="regulatory-note">
          <ShieldCheck size={20} />
          <p>
            Disclosure requirements may vary by state regulations and pharmacy
            category. Kemisto provides publishing assistance and does not
            guarantee legal compliance, government approval or certification.
          </p>
        </div>
      </div>
      <DisclosureFields />
    </section>
  );
}

export function PricingSection() {
  return (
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
  );
}
export function AddressSection() {
  return (
    <section className="section container" id="website-address">
      <WebsiteAddress />
    </section>
  );
}
export function Testimonials() {
  return (
    <section className="section container testimonial-section" id="stories">
      <h2>From pharmacy owners</h2>
      <p>
        Customer stories will appear here once participating owners have shared
        their experience.
      </p>
    </section>
  );
}
export function FAQSection() {
  return (
    <section className="section faq-section" id="faqs">
      <div className="container faq-layout">
        <div>
          <h2>Questions from pharmacy owners.</h2>
          <p>
            Everything else you’d like to know about taking your pharmacy
            online.
          </p>
          <DemoButton
            kind="signup"
            title="Tell us about your pharmacy."
            className="text-button"
          >
            Still have a question?
            <ArrowUpRight size={16} />
          </DemoButton>
        </div>
        <FAQ />
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="container final-cta">
      <div>
        <h2>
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
          <DemoButton
            className="button dark-secondary"
            kind="signup"
            title="Explore a Kemisto demo for your pharmacy."
          >
            Request a Demo
            <ArrowUpRight size={15} />
          </DemoButton>
        </div>
        <span className="cta-small">
          <Check size={13} />
          Simple setup. Your identity. A more connected pharmacy.
        </span>
      </div>
      <div className="final-preview">
        <PharmacyPreview mini />
        <div className="final-phone">
          <PhonePreview />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const groups = [
    {
      name: "Product",
      links: [
        ["Features", "features"],
        ["Website Templates", "templates"],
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
        ["Partners", "partners"],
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
      "Kemisto is being designed to help Indian pharmacies create a professional online presence and publish medicine availability. This website is a product demonstration.",
    contact:
      "Contact and sales enquiry delivery will be available when the live platform is connected. The demonstration form does not send messages.",
    careers: "No open positions have been published in this demonstration.",
    partners:
      "Billing software and pharmacy partnerships are planned. No listed integration implies an active partnership.",
    help: "The live help centre is in preparation. The FAQs on this page explain current capabilities and planned functionality.",
    docs: "Documentation for setup, inventory import, supported connections and publishing will be available with the live platform.",
    blog: "Articles and pharmacy product updates will be published here when available.",
    privacy:
      "This demonstration does not submit or store form data and uses no analytics or tracking cookies. Your hosting provider may log requests. A final privacy policy must be supplied before production data collection.",
    terms:
      "This is a demonstration website. Prices, capabilities and plans are illustrative, with no commercial offer or contract formed. Final terms must be supplied before a commercial launch.",
    refund:
      "No payments are collected on this demonstration. A refund policy and payment terms must be provided before subscriptions are sold.",
    disclaimer:
      "Sample medicine availability, profiles, timestamps and licence information are illustrative. Kemisto does not provide medical advice, guarantee stock availability or guarantee regulatory compliance.",
  };
  return (
    <footer className="site-footer container">
      <div className="footer-top">
        <div className="footer-brand">
          <Brand />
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
                "integrations",
                "pricing",
                "faqs",
              ].includes(id) ? (
                <a href={`#${id}`} key={id}>
                  {label}
                </a>
              ) : (
                <DemoButton
                  kind="info"
                  title={label}
                  detail={messages[id]}
                  className="footer-link"
                  key={id}
                >
                  {label}
                </DemoButton>
              ),
            )}
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Kemisto.com. All rights reserved.
        </span>

        <a href="#home">
          Back to top
          <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
