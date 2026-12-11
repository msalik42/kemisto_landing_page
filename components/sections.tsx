import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  CheckCheck,
  ChevronRight,
  CircleCheck,
  Cloud,
  Cross,
  Database,
  FileCheck2,
  FileSpreadsheet,
  Globe,
  LayoutDashboard,
  Link2,
  Monitor,
  Package,
  Pill,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Upload,
  Users,
  Wifi,
  X,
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
  MedicineRows,
  PharmacyPreview,
  PhonePreview,
  QR,
  SectionTitle,
  StartLink,
  Tick,
} from "./ui";
import { GlassCapsule } from "./glass-capsule";

export function Hero() {
  return (
    <>
      <section className="hero container hero--reference" id="home" data-enter>
        <HeroCopy />
        <GlassCapsule />
        <span className="hero-wordmark" aria-hidden="true">
          kemisto.
        </span>
      </section>
      <div className="capability-strip">
        <div className="container">
          <p>
            A digital front door.
            <br />
            <strong>For every kind of pharmacy.</strong>
          </p>
          <span>
            <Cross size={22} />
            Independent pharmacies
          </span>
          <span>
            <Package size={22} />
            Retail medical stores
          </span>
          <span>
            <ShieldCheck size={22} />
            Hospital pharmacies
          </span>
          <span>
            <Users size={22} />
            Growing pharmacy chains
          </span>
        </div>
      </div>
    </>
  );
}

export function ProblemSolution() {
  return (
    <section className="section container problem-section">
      <SectionTitle
        moment="word-highlight"
        label="01 / A LITTLE LESS TO MANAGE"
        title="Running a Pharmacy Is Enough Work. Managing a Website Shouldn’t Be."
        description="You take care of your community. We’ll help you take care of your online presence."
      />
      <div className="comparison">
        <div className="before-panel">
          <span className="panel-label">Managing things separately</span>
          <h3>Website work adds up.</h3>
          {[
            "A website that needs constant attention",
            "Medicine stock updated by hand",
            "Licence details in scattered files",
            "The same stock enquiries, every day",
            "Online information that falls behind",
          ].map((t) => (
            <div className="comparison-row" key={t}>
              <X size={15} />
              {t}
            </div>
          ))}
          <div className="scattered-tags">
            <span>
              <FileSpreadsheet size={14} />
              stock_final_v3.xlsx
            </span>
            <span>
              <Bell size={14} />
              “Is it available?”
            </span>
            <span>
              <FileCheck2 size={14} />
              licence.pdf
            </span>
          </div>
        </div>
        <div className="comparison-connector">
          <ArrowRight size={20} />
        </div>
        <div className="after-panel">
          <span className="panel-label">With Kemisto</span>
          <h3>One place for your pharmacy.</h3>
          <div className="connected-hub">
            <span className="hub-node n1">
              <Globe />
              Your website
            </span>
            <span className="hub-node n2">
              <Package />
              Your inventory
            </span>
            <span className="hub-brand">
              <Cross size={25} />
            </span>
            <span className="hub-node n3">
              <ShieldCheck />
              Your disclosures
            </span>
            <span className="hub-node n4">
              <Users />
              Your customers
            </span>
          </div>
          <p>
            <CircleCheck size={17} />
            One simple platform. A more connected pharmacy.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section className="section features-section" id="features">
      <div className="container">
        <SectionTitle
          label="02 / MADE FOR THE EVERYDAY"
          title="Everything Your Pharmacy Needs to Go Digital"
          description="A pharmacy website, searchable stock and store information, managed together."
        />
        <div className="bento-grid">
          <article className="feature-card website-feature">
            <div className="feature-copy">
              <span className="feature-icon">
                <Globe />
              </span>
              <h3>Instant Pharmacy Website</h3>
              <p>
                Your own professional, mobile-friendly website. No code, no
                complexity. Just your pharmacy, beautifully online.
              </p>
              <a href="#templates" className="text-button">
                Find your look
                <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="feature-browser">
              <PharmacyPreview mini />
            </div>
          </article>
          <article className="feature-card inventory-feature">
            <span className="feature-icon">
              <Pill />
            </span>
            <h3>Medicine Stock Management</h3>
            <p>
              Help customers find medicines, pack sizes and availability before
              they visit.
            </p>
            <div className="mini-inventory">
              <div>
                <b>Medicine inventory</b>
                <span>Sample data</span>
              </div>
              <MedicineRows />
            </div>
          </article>
          <article className="feature-card sync-feature">
            <span className="feature-icon">
              <RefreshCw />
            </span>
            <h3>Automatic Stock Synchronisation</h3>
            <p>
              Keep your website connected to supported billing software. Less
              manual work, fresher information.
            </p>
            <div className="sync-mini-flow">
              <span>
                <Database />
              </span>
              <i />
              <span className="green">
                <Cross />
              </span>
              <i />
              <span>
                <Globe />
              </span>
            </div>
            <div className="mini-status">
              <span className="status-dot" />
              Automatic sync · Planned capability
              <CheckCheck size={15} />
            </div>
          </article>
          <article className="feature-card licence-feature">
            <span className="feature-icon">
              <ShieldCheck />
            </span>
            <h3>Drug Licence Management</h3>
            <p>
              Give your licence details, holder information and registered
              premises a clear home.
            </p>
            <div className="mini-document">
              <div>
                <ShieldCheck size={20} />
                <b>Drug licence information</b>
              </div>
              <span>LICENCE HOLDER</span>
              <strong>LifeCare Pharmacy · Sample</strong>
              <div className="document-line" />
              <div className="document-line short" />
              <span className="document-label">
                <Check size={12} />
                Information published
              </span>
            </div>
          </article>
          <article className="feature-card pharmacist-feature">
            <span className="feature-icon">
              <Users />
            </span>
            <h3>Pharmacist Profiles</h3>
            <p>Introduce the registered professionals behind your counter.</p>
            <div className="profile-mini">
              <div className="avatar">AP</div>
              <div>
                <b>
                  A. Patil <span>Sample profile</span>
                </b>
                <small>B.Pharm · Registered pharmacist</small>
                <span className="profile-tag">
                  <FileCheck2 size={12} />
                  Registration details
                </span>
              </div>
            </div>
          </article>
          <article className="feature-card qr-feature">
            <span className="feature-icon">
              <Link2 />
            </span>
            <h3>Smart QR Code</h3>
            <p>From your counter to your website. One simple scan.</p>
            <div className="qr-feature-art">
              <QR />
              <div>
                <span>
                  YOUR PHARMACY.
                  <br />
                  ONE SCAN AWAY.
                </span>
                <ArrowUpRight size={25} />
                <small>Illustrative QR</small>
              </div>
            </div>
          </article>
          <article className="feature-card slim-feature">
            <span className="feature-icon">
              <Bell />
            </span>
            <h3>Compliance Assistance</h3>
            <p>
              Helpful reminders for stock updates and incomplete pharmacy
              information.
            </p>
            <div className="reminder-mini">
              <span className="amber-dot" />
              Add pharmacist registration details
              <ChevronRight size={14} />
            </div>
          </article>
          <article className="feature-card slim-feature">
            <span className="feature-icon">
              <Globe />
            </span>
            <h3>Custom Domain</h3>
            <p>
              Your name, front and centre. Use a Kemisto address or connect your
              own domain.
            </p>
            <div className="domain-mini">
              <Globe size={14} />
              <b>yourpharmacy</b>.com
              <Check size={14} />
            </div>
          </article>
          <article className="feature-card slim-feature">
            <span className="feature-icon">
              <FileSpreadsheet />
            </span>
            <h3>Excel & CSV Import</h3>
            <p>
              Bring thousands of medicine records over from your existing stock
              reports.
            </p>
            <div className="upload-mini">
              <Upload size={16} />
              <span>stock-report.xlsx</span>
              <span className="file-tag">XLSX / CSV</span>
            </div>
          </article>
        </div>
        <p className="section-footnote">
          Product interfaces show demonstration data. Publishing, imports and
          automatic synchronisation require the live platform.
        </p>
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
            Beautiful websites.
            <br />
            Made for your pharmacy.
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
          title="Simple Pricing. No Complicated Setup."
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
      <div className="testimonial-heading">
        <h2>A place for your pharmacy's story.</h2>
        <p>
          Real experiences belong here.
          <br />
          <span className="demo-outline">
            TESTIMONIAL LAYOUT PREVIEW / NO CUSTOMER ENDORSEMENTS
          </span>
        </p>
      </div>
      <div className="testimonial-grid">
        {[
          ["Independent pharmacy", "A website that feels like your store."],
          ["Retail medical store", "Medicine availability, easier to find."],
          ["Pharmacy chain", "A connected presence for every branch."],
        ].map(([category, title]) => (
          <article key={category}>
            <span className="story-category">{category}</span>
            <h3 className="story-title">{title}</h3>
            <div className="testimonial-author">
              <div className="avatar">
                <Users size={21} aria-hidden="true" />
              </div>
              <div>
                <b>Pharmacy owner photograph</b>
                <small>Medical store name / City</small>
              </div>
            </div>
            <p className="story-label">
              Customer feedback placeholder. Published with permission when
              genuine stories are available.
            </p>
          </article>
        ))}
      </div>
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
