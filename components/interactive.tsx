"use client";
import { faqs, navigation, plans, templates } from "@/lib/content";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  Globe,
  Menu,
  Play,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { Brand, PharmacyPreview, PhonePreview, StartLink, Tick } from "./ui";
type ModalState = {
  kind: "demo" | "signup" | "info" | "template";
  title: string;
  template?: string;
  detail?: string;
};
const DialogContext = createContext<(state: ModalState) => void>(() => {});
export const LanguageContext = createContext({
  hindi: false,
  setHindi: (_value: boolean) => {},
});
export function Experience({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalState | null>(null);
  const [hindi, setHindi] = useState(false);
  const [sent, setSent] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (modal) {
      setSent(false);
      dialog.current?.showModal();
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    } else dialog.current?.close();
  }, [modal]);
  function close() {
    setModal(null);
  }
  return (
    <LanguageContext.Provider value={{ hindi, setHindi }}>
      <DialogContext.Provider value={setModal}>
        {children}
        <dialog
          ref={dialog}
          className={`modal ${modal?.kind === "template" || modal?.kind === "demo" ? "wide-modal" : ""}`}
          onCancel={close}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          aria-labelledby="modal-title"
        >
          <button
            className="icon-button modal-close"
            aria-label="Close dialog"
            onClick={close}
          >
            <X />
          </button>
          {modal && (
            <div className="modal-content">
              <span className="eyebrow">KEMISTO PRODUCT PREVIEW</span>
              <h2 id="modal-title">{modal.title}</h2>
              {modal.kind === "demo" || modal.kind === "template" ? (
                <>
                  <p>
                    This interactive design preview uses sample pharmacy
                    information. Stock, licences and QR codes are illustrative.
                  </p>
                  <div
                    style={
                      {
                        "--template-color":
                          templates.find((t) => t.style === modal.template)
                            ?.tone || "#047857",
                      } as CSSProperties
                    }
                  >
                    <PharmacyPreview variant={modal.template} />
                  </div>
                  <p className="modal-note">
                    No medicine orders or payments are accepted in this
                    demonstration.
                  </p>
                  <button
                    className="button primary"
                    onClick={() =>
                      setModal({
                        kind: "signup",
                        title: "Make this pharmacy website yours.",
                      })
                    }
                  >
                    Use this template
                    <ArrowRight size={17} />
                  </button>
                </>
              ) : modal.kind === "info" ? (
                <>
                  <p>{modal.detail}</p>
                  <button className="button primary" onClick={close}>
                    Got it
                    <Check size={17} />
                  </button>
                </>
              ) : (
                <>
                  <p>
                    Explore the setup experience. This is a demonstration form;
                    no account is created and your information is not sent or
                    saved.
                  </p>
                  {sent ? (
                    <div className="form-success" role="status">
                      <ShieldCheck size={30} />
                      <h3>Your preview is ready to explore.</h3>
                      <p>
                        In the live product, your onboarding would continue
                        here. No information has been submitted.
                      </p>
                      <button
                        className="button primary"
                        onClick={() =>
                          setModal({
                            kind: "demo",
                            title: "Meet your pharmacy’s new website.",
                          })
                        }
                      >
                        Explore the website preview
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setSent(true);
                      }}
                      className="setup-form"
                    >
                      <label htmlFor="store-name">Medical store name</label>
                      <input
                        id="store-name"
                        name="store"
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="organization"
                        placeholder="e.g. LifeCare Pharmacy"
                      />
                      <label htmlFor="owner-email">Work email</label>
                      <input
                        id="owner-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@yourpharmacy.com"
                      />
                      <label className="checkbox-label">
                        <input type="checkbox" required />I understand this is a
                        demonstration, with no account registration.
                      </label>
                      <button className="button primary" type="submit">
                        Continue to preview
                        <ArrowRight size={17} />
                      </button>
                    </form>
                  )}
                </>
              )}
            </div>
          )}
        </dialog>
      </DialogContext.Provider>
    </LanguageContext.Provider>
  );
}
export function DemoButton({
  children = "View Live Demo",
  className = "button secondary",
  kind = "demo",
  title,
  detail,
  template,
}: {
  children?: ReactNode;
  className?: string;
  kind?: ModalState["kind"];
  title?: string;
  detail?: string;
  template?: string;
}) {
  const open = useContext(DialogContext);
  return (
    <button
      className={`${className}${className.split(" ").includes("button") ? ` btn ${className.includes("primary") ? "btn--primary" : "btn--secondary"}` : ""}`}
      onClick={() =>
        open({
          kind,
          title: title || "Meet your pharmacy’s new website.",
          detail,
          template,
        })
      }
    >
      {children}
      {kind === "demo" ? (
        <Play size={15} />
      ) : kind === "signup" ? (
        <ArrowUpRight size={16} />
      ) : null}
    </button>
  );
}
export function Header() {
  const [menu, setMenu] = useState(false);
  const { hindi, setHindi } = useContext(LanguageContext);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <header className="site-header" lang={hindi ? "hi" : "en"}>
      <div className="header-inner">
        <Brand />
        <nav
          className={menu ? "nav-links open" : "nav-links"}
          id="main-navigation"
          aria-label="Main navigation"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setMenu(false);
              menuButton.current?.focus();
            }
          }}
        >
          {navigation.map(([name, id], i) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {hindi
                ? [
                    "होम",
                    "विशेषताएँ",
                    "कैसे काम करता है",
                    "इंटीग्रेशन",
                    "टेम्पलेट",
                    "मूल्य",
                    "सवाल",
                  ][i]
                : name}
            </a>
          ))}
          <div className="mobile-actions">
            <DemoButton
              kind="info"
              title="Login is coming with the live platform."
              detail="Authentication is not connected in this design preview. No login credentials are collected."
            >
              Login
            </DemoButton>
            <StartLink />
          </div>
        </nav>
        <div className="header-actions">
          <label className="language-selector">
            <Globe size={14} />
            <select
              aria-label="Language"
              value={hindi ? "hi" : "en"}
              onChange={(e) => setHindi(e.target.value === "hi")}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
            </select>
            <ChevronDown size={12} />
          </label>
          <DemoButton
            className="login-link"
            kind="info"
            title="Login is coming with the live platform."
            detail="Authentication is not connected in this design preview. No login credentials are collected."
          >
            Login
          </DemoButton>
          <StartLink>{hindi ? "शुरू करें" : "Get Started"}</StartLink>
        </div>
        <button
          ref={menuButton}
          className="icon-button mobile-toggle"
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="main-navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function HeroCopy() {
  const { hindi } = useContext(LanguageContext);
  return (
    <div className="hero-copy" lang={hindi ? "hi" : "en"}>
      <div className="hero-left">
        <div className="hero-label">
          <span className="india-mark">
            <i />
            <i />
            <i />
          </span>
          {hindi
            ? "भारतीय मेडिकल स्टोर के लिए बनाया गया"
            : "Built for Indian medical stores"}
        </div>
        <h1>
          {hindi ? (
            <>
              आपका मेडिकल स्टोर।
              <br />
              <span>अब ऑनलाइन।</span>
            </>
          ) : (
            <>
              <span className="hero-heading-first">
                Your Medical
                <br />
                Store.
              </span>
              <br />
              <span className="hero-mobile-ending">Now Online.</span>
            </>
          )}
        </h1>
        <p>
          {hindi
            ? "अपनी फार्मेसी की पेशेवर वेबसाइट बनाएँ, दवाओं की उपलब्धता और लाइसेंस की जानकारी दिखाएँ और अपना बिलिंग सॉफ्टवेयर जोड़ें — एक सरल प्लेटफॉर्म से।"
            : "Launch your professional pharmacy website, publish medicine availability, display licence information and connect your existing billing software — all from one simple platform."}
        </p>
      </div>
      <div className="hero-right">
        <p className="hero-promise" aria-hidden="true">
          {hindi ? (
            "अब ऑनलाइन।"
          ) : (
            <>
              Now
              <br />
              Online.
            </>
          )}
        </p>
        <div className="hero-buttons">
          <StartLink>
            {hindi
              ? "अपनी फार्मेसी वेबसाइट बनाएँ"
              : "Create Your Pharmacy Website"}
          </StartLink>
          <DemoButton>{hindi ? "डेमो देखें" : "View Live Demo"}</DemoButton>
        </div>
      </div>
      <div className="hero-trust">
        <Tick>{hindi ? "कोडिंग की ज़रूरत नहीं" : "No coding required"}</Tick>
        <Tick>
          {hindi ? "मोबाइल फ्रेंडली वेबसाइट" : "Mobile-friendly website"}
        </Tick>
        <Tick>
          {hindi
            ? "कनेक्ट होने पर स्वतः स्टॉक अपडेट"
            : "Automatic stock updates when connected"}
        </Tick>
        <Tick>
          {hindi ? "भारतीय फार्मेसियों के लिए" : "Built for Indian pharmacies"}
        </Tick>
      </div>
      {hindi && (
        <small className="language-note">
          हिन्दी परिचय उपलब्ध है। नीचे उत्पाद का विस्तृत विवरण अंग्रेज़ी में है।
        </small>
      )}
    </div>
  );
}
export function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <>
      <div
        className="billing-toggle"
        role="group"
        aria-label="Billing frequency"
      >
        <button aria-pressed={!yearly} onClick={() => setYearly(false)}>
          Monthly
        </button>
        <button aria-pressed={yearly} onClick={() => setYearly(true)}>
          Yearly <span>Better value</span>
        </button>
      </div>
      <div className="pricing-grid">
        {plans.map((plan, i) => (
          <article
            key={plan.name}
            className={`price-card ${i === 1 ? "recommended" : ""}`}
          >
            {i === 1 && (
              <div className="recommended-label">
                Recommended for your pharmacy
              </div>
            )}
            <h3>{plan.name}</h3>
            <p>{plan.description}</p>
            <div className="price">
              ₹{(yearly ? plan.year : plan.month).toLocaleString("en-IN")}
              <span>/{yearly ? "year" : "month"}</span>
            </div>
            <small>
              {yearly ? "Billed yearly" : "Billed monthly"} · Illustrative price
            </small>
            <DemoButton
              kind="signup"
              title={`Explore the ${plan.name} plan.`}
              className={i === 1 ? "button primary" : "button secondary"}
            >
              Choose {plan.name}
            </DemoButton>
            <div className="plan-divider" />
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Check size={15} />
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="pricing-note">
        Demonstration pricing and features. Final commercial terms may change. ¹
        Sync depends on an implemented, supported connection.
      </p>
      <div className="chain-contact">
        <span>
          More than one pharmacy? <strong>Let’s grow together.</strong>
        </span>
        <DemoButton
          kind="signup"
          title="Explore Kemisto for your pharmacy chain."
          className="text-button"
        >
          Contact sales <ArrowUpRight size={16} />
        </DemoButton>
      </div>
    </>
  );
}
export function TemplateGallery() {
  const [active, setActive] = useState(0);
  const template = templates[active];
  return (
    <div className="template-studio">
      <div
        className="studio-selector"
        role="group"
        aria-label="Choose a pharmacy website template"
      >
        <div className="studio-list-heading">
          <span>The collection</span>
          <span>01 - 06</span>
        </div>
        {templates.map((item, index) => (
          <button
            key={item.style}
            className="studio-option"
            aria-pressed={active === index}
            aria-controls="template-showcase"
            onClick={() => setActive(index)}
          >
            <span className="studio-index">0{index + 1}</span>
            <span className="studio-option-copy">
              <strong>{item.name}</strong>
              <small>{item.tag}</small>
            </span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </button>
        ))}
        <p className="studio-note">
          Every design includes a mobile layout.
          <br />
          Add your pharmacy name, stock and details.
        </p>
      </div>
      <article
        className="studio-showcase"
        id="template-showcase"
        aria-labelledby="studio-template-name"
        style={{ "--template-color": template.tone } as CSSProperties}
      >
        <div className="studio-stage-top">
          <span>kemisto / websites</span>
          <span>
            0{active + 1}
            <i />
            06
          </span>
        </div>
        <div className="studio-product" key={template.style}>
          <div className="studio-browser">
            <PharmacyPreview variant={template.style} />
          </div>
          <div className={`studio-phone studio-phone--${template.style}`}>
            <PhonePreview />
          </div>
        </div>
        <div className="studio-stage-bottom">
          <div>
            <span className="studio-preview-label">
              Desktop & mobile preview
            </span>
            <h3 id="studio-template-name" aria-live="polite" aria-atomic="true">
              {template.name}
            </h3>
          </div>
          <div className="studio-actions">
            <DemoButton
              kind="template"
              title={template.name}
              template={template.style}
              className="button studio-preview-button"
            >
              <span className="sr-only">Preview {template.name}</span>
              <span aria-hidden="true">View design</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </DemoButton>
            <DemoButton
              kind="signup"
              title={`Get started with ${template.name}.`}
              className="button studio-select-button"
            >
              Select template
              <ArrowRight size={16} aria-hidden="true" />
            </DemoButton>
          </div>
        </div>
      </article>
    </div>
  );
}
export function WebsiteAddress() {
  const [name, setName] = useState("LifeCare Pharmacy");
  const [result, setResult] = useState("");
  const slug = name
    .toLowerCase()
    .replace(/\b(pharmacy|medical store|medicals)\b/g, "")
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-")
    .slice(0, 50);
  function check(e: FormEvent) {
    e.preventDefault();
    setResult(
      slug
        ? "Preview generated. Availability cannot be verified in this demonstration. No address has been reserved."
        : "Enter a store name with at least one English letter or number to generate a URL.",
    );
  }
  return (
    <div className="address-card">
      <div>
        <h2>Choose your pharmacy’s website address.</h2>
        <p>
          Give your pharmacy a home your customers can find, remember and share.
        </p>
      </div>
      <form onSubmit={check}>
        <label htmlFor="pharmacy-name">Your medical store name</label>
        <div className="address-input">
          <input
            id="pharmacy-name"
            value={name}
            maxLength={100}
            required
            minLength={2}
            onChange={(e) => {
              setName(e.target.value);
              setResult("");
            }}
          />
          <button
            type="submit"
            className="icon-button"
            aria-label="Check website address"
          >
            <Search size={18} />
          </button>
        </div>
        <div className="url-preview">
          <Globe size={18} />
          <span>
            <strong>{slug || "your-pharmacy"}</strong>.kemisto.com
          </span>
        </div>
        <div className="address-actions">
          <button className="button secondary" type="submit">
            Check availability
          </button>
          <DemoButton
            kind="signup"
            title={`Create ${slug || "your-pharmacy"}.kemisto.com`}
            className="button primary"
          >
            Create Website
          </DemoButton>
        </div>
        <p className="address-hint" role="status">
          {result ||
            "Demonstration only. Address availability is not connected to a live service."}
        </p>
      </form>
    </div>
  );
}
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {faqs.map(([q, a], i) => (
        <div className={`faq-item ${open === i ? "expanded" : ""}`} key={q}>
          <h3>
            <button
              id={`faq-question-${i}`}
              aria-expanded={open === i}
              aria-controls={`faq-answer-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {q}
              <span aria-hidden="true">{open === i ? "−" : "+"}</span>
            </button>
          </h3>
          <div
            id={`faq-answer-${i}`}
            role="region"
            aria-labelledby={`faq-question-${i}`}
            hidden={open !== i}
          >
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
export function DisclosureFields() {
  const [fields, setFields] = useState([
    "Medical store information",
    "Drug licence details",
    "Registered pharmacist",
    "Stock availability & update time",
    "Contact details",
    "Website URL & QR code",
  ]);
  const all = [
    "Medical store information",
    "Drug licence details",
    "Registered pharmacist",
    "Stock availability & update time",
    "Contact details",
    "Website URL & QR code",
  ];
  return (
    <fieldset className="disclosure-fields">
      <legend>
        Public profile fields <span>Configurable preview</span>
      </legend>
      {all.map((f) => (
        <label key={f}>
          <input
            type="checkbox"
            checked={fields.includes(f)}
            onChange={() =>
              setFields(
                fields.includes(f)
                  ? fields.filter((x) => x !== f)
                  : [...fields, f],
              )
            }
          />
          <span>{f}</span>
          <span className="field-state">
            {fields.includes(f) ? "Visible" : "Hidden"}
          </span>
        </label>
      ))}
      <small>Preview settings only. Changes are not saved.</small>
    </fieldset>
  );
}
export function DownloadQR() {
  const open = useContext(DialogContext);
  return (
    <button
      className="button secondary compact"
      onClick={() => {
        const svg =
          '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="400" height="240" fill="#e6f9f2"/><text x="30" y="70" font-family="sans-serif" font-size="24" fill="#047857">Kemisto QR preview</text><text x="30" y="115" font-family="sans-serif" font-size="16">lifecare.kemisto.com</text><text x="30" y="165" font-family="sans-serif" font-size="13">Demonstration only. No live QR generated.</text></svg>';
        const url = URL.createObjectURL(
          new Blob([svg], { type: "image/svg+xml" }),
        );
        const a = document.createElement("a");
        a.href = url;
        a.download = "kemisto-qr-demonstration.svg";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        open({
          kind: "info",
          title: "Your preview file has been downloaded.",
          detail:
            "The SVG is a labelled demonstration card, not a scannable pharmacy QR code. Live QR generation requires a published website address.",
        });
      }}
    >
      <Download size={14} />
      Download QR preview
    </button>
  );
}
