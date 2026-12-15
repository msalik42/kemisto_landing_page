"use client";
import { Localized, LanguageContext } from "./language";
import { adminUrl, faqs, navigation, pharmacyPlan } from "@/lib/content";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cross,
  ChevronDown,
  Globe,
  Menu,
  Info,
  X,
} from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Brand, StartLink } from "./ui";
import Image from "next/image";

function TemplateScreen({ mobile = false }: { mobile?: boolean }) {
  return (
    <Localized>
      {
        <Image
          className="template-showcase-image"
          src={
            mobile
              ? "/templates/emerald-healthcare-mobile.webp"
              : "/templates/emerald-healthcare-desktop.webp"
          }
          alt={
            mobile
              ? "Emerald Healthcare mobile website showing LifeCare Pharmacy, medicine search, contact information, opening hours and directions"
              : "Emerald Healthcare desktop website showing LifeCare Pharmacy, medicine availability, store information, hours and contact links"
          }
          width={mobile ? 852 : 1448}
          height={mobile ? 1847 : 1086}
          loading="lazy"
          decoding="async"
          unoptimized
        />
      }
    </Localized>
  );
}

type ModalState = {
  kind: "signup" | "info";
  title: string;
  detail?: string;
};
const DialogContext = createContext<(state: ModalState) => void>(() => {});
export { LanguageContext } from "./language";
export function Experience({
  children,
  pageTitle,
}: {
  children: ReactNode;
  pageTitle?: "search" | "partner";
}) {
  const [modal, setModal] = useState<ModalState | null>(null);
  const [hindi, setHindi] = useState(false);
  const [languageReady, setLanguageReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      setHindi(localStorage.getItem("kemisto-language") === "hi");
    } catch {
      /* Storage can be disabled; the switch still works. */
    }
    setLanguageReady(true);
  }, []);
  useEffect(() => {
    if (!languageReady) return;
    const language = hindi ? "hi" : "en";
    document.documentElement.lang = language;
    document.title =
      pageTitle === "partner"
        ? hindi
          ? "पार्टनर बनें | Kemisto"
          : "Become a Partner | Kemisto"
        : pageTitle === "search"
          ? hindi
            ? "दवा खोजें | Kemisto"
            : "Find medicine near you | Kemisto"
          : hindi
            ? "Kemisto — आपका मेडिकल स्टोर। अब ऑनलाइन।"
            : "Kemisto — Your Medical Store. Now Online.";
    try {
      localStorage.setItem("kemisto-language", language);
    } catch {
      /* Language remains available for this visit. */
    }
  }, [hindi, languageReady, pageTitle]);
  useEffect(() => {
    if (modal) {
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
        <Localized>{children}</Localized>
        <Localized>
          <dialog
            ref={dialog}
            className="modal"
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
                <span className="eyebrow">KEMISTO</span>
                <h2 id="modal-title">{modal.title}</h2>
                {modal.kind === "info" ? (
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
                      Create your business account in the Kemisto workspace.
                      This page does not collect account or payment details.
                    </p>
                    <ol className="onboarding-summary">
                      <li>Register your pharmacy and complete its profile.</li>
                      <li>
                        Choose a website design, then add medicines or import
                        CSV stock.
                      </li>
                      <li>
                        Publish your website and download your branch QR
                        display.
                      </li>
                    </ol>
                    <p className="modal-note">
                      Plan prices are a reference. Online checkout is not
                      available here. Template choices are saved inside the
                      workspace.
                    </p>
                    <a className="button primary" href={adminUrl}>
                      Open business workspace <ArrowUpRight size={17} />
                    </a>
                  </>
                )}
              </div>
            )}
          </dialog>
        </Localized>
      </DialogContext.Provider>
    </LanguageContext.Provider>
  );
}
export function DialogButton({
  children = "Get started",
  className = "button secondary",
  kind = "signup",
  title,
  detail,
}: {
  children?: ReactNode;
  className?: string;
  kind?: ModalState["kind"];
  title?: string;
  detail?: string;
}) {
  const open = useContext(DialogContext);
  return (
    <Localized>
      {
        <button
          className={`${className}${className.split(" ").includes("button") ? ` btn ${className.includes("primary") ? "btn--primary" : "btn--secondary"}` : ""}`}
          onClick={() =>
            open({
              kind,
              title: title || "Meet your pharmacy’s new website.",
              detail,
            })
          }
        >
          {children}
          {kind === "signup" ? <ArrowUpRight size={16} /> : null}
        </button>
      }
    </Localized>
  );
}
export function Header({ homePage = true }: { homePage?: boolean } = {}) {
  const [menu, setMenu] = useState(false);
  const { hindi, setHindi } = useContext(LanguageContext);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <Localized>
      {
        <header className="site-header" lang={hindi ? "hi" : "en"}>
          <div className="header-inner">
            <Brand homePage={homePage} />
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
              {navigation.map(([name, id]) => (
                <a
                  key={id}
                  href={`${homePage ? "" : "/"}#${id}`}
                  onClick={() => setMenu(false)}
                >
                  {name}
                </a>
              ))}
              <div className="mobile-actions">
                <a className="login-link" href={adminUrl}>
                  Login
                </a>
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
              <a className="login-link" href={adminUrl}>
                Login
              </a>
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
      }
    </Localized>
  );
}
export function HeroCopy() {
  const { hindi } = useContext(LanguageContext);
  return (
    <Localized>
      {
        <div className="shop-intro" lang={hindi ? "hi" : "en"}>
          <p className="print-label">
            <span className="shop-cross" aria-hidden="true">
              <Cross size={18} aria-hidden="true" />
            </span>
            {hindi
              ? "भारतीय मेडिकल स्टोर के लिए"
              : "Built for Indian medical stores"}
          </p>
          <h1 data-enter-whole>
            {hindi ? "आपका मेडिकल स्टोर।" : "Your medical store."}
            <em>{hindi ? "अब ऑनलाइन।" : "Now online."}</em>
          </h1>
          <p className="shop-description">
            {hindi
              ? "अपनी वेबसाइट पर दवाओं की उपलब्धता, फार्मासिस्ट की जानकारी और दुकान का पता साझा करें।"
              : "Show customers what’s on your shelves, who’s behind the counter and where to find you. All on your pharmacy’s own website."}
          </p>
          <div className="shop-actions">
            <StartLink>
              {hindi ? "अपनी वेबसाइट बनाएँ" : "Create your pharmacy website"}
            </StartLink>
            <a className="shop-feature-link" href="#features">
              Explore features <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <ul className="shop-reassurance" aria-label="Website benefits">
            <li>
              <Check size={16} aria-hidden="true" />
              No coding required
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              Mobile-friendly website
            </li>
          </ul>
        </div>
      }
    </Localized>
  );
}
export function Pricing() {
  const amount = (value: number) => `\u20b9${value.toLocaleString("en-IN")}`;
  return (
    <Localized>
      <article className="complete-plan" aria-labelledby="complete-plan-title">
        <div className="complete-plan-promotion" aria-label="Promotional offer">
          <div>
            <p className="promotion-eyebrow">Limited launch offer</p>
            <p className="promotion-headline">
              {pharmacyPlan.promotion.headline}
            </p>
            <p className="promotion-eligibility">
              {pharmacyPlan.promotion.eligibility}
            </p>
          </div>
          <span className="promotion-separator" aria-hidden="true" />
          <p className="promotion-terms">{pharmacyPlan.promotion.terms}</p>
        </div>
        <div className="complete-plan-price">
          <p className="complete-plan-label">
            One plan. Every current feature.
          </p>
          <h3 id="complete-plan-title">{pharmacyPlan.name}</h3>
          <p className="complete-plan-description">
            {pharmacyPlan.description}
          </p>
          <div className="complete-plan-intro">
            <span>First 6 months</span>
            <p>
              <strong>{amount(pharmacyPlan.introductoryMonthly)}</strong>
              <span>/month</span>
            </p>
            <span>No monthly subscription fee for the first 6 months.</span>
          </div>
          <div className="complete-plan-registration">
            <span>One-time registration per branch</span>
            <strong>{amount(pharmacyPlan.registrationFee)}</strong>
          </div>
          <p className="complete-plan-intro-total">
            <span>Total for the first 6 months per branch</span>
            <strong>
              {amount(
                pharmacyPlan.registrationFee +
                  pharmacyPlan.introductoryMonthly *
                    pharmacyPlan.introductoryMonths,
              )}
            </strong>
          </p>
          <div className="complete-plan-renewal">
            <h4>From month 7</h4>
            <p>
              <strong>{amount(pharmacyPlan.renewalMonthly)}</strong>
              <span>/month per branch</span>
            </p>
            <span>Monthly renewal for each pharmacy branch.</span>
          </div>
          <StartLink>Get Started</StartLink>
        </div>
        <div className="complete-plan-features">
          <h4>Everything you need to run your pharmacy online.</h4>
          <p className="complete-plan-feature-intro">
            All current features are included from day one.
          </p>
          <ul>
            {pharmacyPlan.features.map((feature) => (
              <li key={feature}>
                <Check size={18} aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <p className="complete-plan-roadmap">
            Automatic billing-software connections and custom domains are coming
            soon.
          </p>
          <p className="complete-plan-payment-note">
            Registration and subscription payments are not collected on this
            page.
          </p>
        </div>
      </article>
    </Localized>
  );
}
export function TemplateGallery() {
  return (
    <Localized>
      {
        <div
          className="template-device-showcase"
          aria-label="Example pharmacy website on desktop and mobile"
        >
          <figure className="template-desktop-example">
            <TemplateScreen />
            <figcaption>Your website on desktop</figcaption>
          </figure>
          <figure className="template-mobile-example">
            <TemplateScreen mobile />
            <figcaption>The same website on mobile</figcaption>
          </figure>
        </div>
      }
    </Localized>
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
        ? "Your address preview is ready. Availability is checked in the business workspace before you save. No address has been reserved here."
        : "Enter a store name with at least one English letter or number to generate a URL.",
    );
  }
  return (
    <Localized>
      {
        <div className="address-card" aria-labelledby="website-address-heading">
          <div className="address-intro">
            <p className="print-label">Your store. Your own address.</p>
            <h2 id="website-address-heading">
              Choose your pharmacy’s website address.
            </h2>
            <p>
              A simple link to your store, stock and contact details. Easy to
              share with customers, and ready for your counter’s QR display.
            </p>
            <ul className="address-benefits">
              <li>
                <Check size={17} aria-hidden="true" />A Kemisto subdomain for
                your pharmacy
              </li>
              <li>
                <Check size={17} aria-hidden="true" />
                Choose your address in the business workspace
              </li>
            </ul>
          </div>
          <form className="address-form" onSubmit={check}>
            <label htmlFor="pharmacy-name">Your medical store name</label>
            <div className="address-input">
              <Globe size={19} aria-hidden="true" />
              <input
                id="pharmacy-name"
                value={name}
                maxLength={100}
                required
                minLength={2}
                placeholder="e.g. LifeCare Pharmacy"
                autoComplete="organization"
                aria-describedby="pharmacy-name-hint address-status"
                onChange={(e) => {
                  setName(e.target.value);
                  setResult("");
                }}
              />
            </div>
            <p className="address-field-hint" id="pharmacy-name-hint">
              Start with your store name. Your suggested address appears below.
            </p>
            <div className="address-preview-panel">
              <span className="address-preview-label">
                Your website could be
              </span>
              <div
                className="url-preview"
                aria-live="polite"
                aria-atomic="true"
              >
                <Globe size={20} aria-hidden="true" />
                <span>
                  <strong>{slug || "your-pharmacy"}</strong>.kemisto.com
                </span>
              </div>
            </div>
            <div className="address-actions">
              <DialogButton
                kind="signup"
                title={`Create ${slug || "your-pharmacy"}.kemisto.com`}
                className="button primary"
              >
                Create Website
              </DialogButton>
              <button className="button secondary" type="submit">
                Preview address <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="address-status-note">
              <Info size={17} aria-hidden="true" />
              <p className="address-hint" id="address-status" role="status">
                {result ||
                  "This is an address preview. The workspace checks availability automatically and again when the Owner saves the profile."}
              </p>
            </div>
          </form>
        </div>
      }
    </Localized>
  );
}
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Localized>
      {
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
      }
    </Localized>
  );
}
export function DisclosureFields() {
  const [fields, setFields] = useState([
    "Drug licence details",
    "Registered pharmacist",
  ]);
  const all = ["Drug licence details", "Registered pharmacist"];
  return (
    <Localized>
      {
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
          <small>
            Preview only; changes are not saved here. In the workspace,
            visibility is set per licence and pharmacist record. Store details,
            stock, timestamps and contact information form the public website.
          </small>
        </fieldset>
      }
    </Localized>
  );
}
