import { Localized } from "./language";
import {
  ArrowUpRight,
  Check,
  Cross,
  Globe,
  LockKeyhole,
  MapPin,
  Pill,
  Search,
  ShieldCheck,
} from "lucide-react";
import { adminUrl, templates } from "@/lib/content";
export function Brand({ homePage = true }: { homePage?: boolean }) {
  return (
    <Localized>
      {
        <a
          className="brand"
          href={homePage ? "#home" : "/"}
          aria-label="Kemisto home"
        >
          <img
            className="kemisto-logo"
            src="/branding/kemisto-horizontal-primary.svg"
            alt="Kemisto.com"
            width={220}
            height={38}
          />
        </a>
      }
    </Localized>
  );
}
export function Eyebrow({ children }: { children: React.ReactNode }) {
  const label =
    typeof children === "string"
      ? children.charAt(0) + children.slice(1).toLowerCase()
      : children;
  return (
    <Localized>
      {
        <div className="eyebrow">
          <span />
          {label}
        </div>
      }
    </Localized>
  );
}
export function SectionTitle({
  title,
  description,
  moment,
}: {
  label: string;
  title: string;
  description?: string;
  moment?: string;
}) {
  return (
    <Localized>
      {
        <div className="section-title">
          <h2 data-moment={moment}>{title}</h2>
          {description && <p>{description}</p>}
        </div>
      }
    </Localized>
  );
}
export function StartLink({
  children = "Get Started",
  className = "button primary",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Localized>
      {
        <a
          className={`${className} btn ${className.includes("primary") ? "btn--primary" : "btn--secondary"}`}
          href={adminUrl}
        >
          {children}
          <ArrowUpRight size={17} />
        </a>
      }
    </Localized>
  );
}
export function QR({ small = false }: { small?: boolean }) {
  return (
    <Localized>
      {
        <svg
          className={small ? "qr small" : "qr"}
          viewBox="0 0 29 29"
          role="img"
          aria-label="Illustrative QR code, not scannable"
        >
          <rect width="29" height="29" fill="white" />
          {[
            [2, 2],
            [20, 2],
            [2, 20],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect
                x={x}
                y={y}
                width="7"
                height="7"
                rx=".5"
                fill="currentColor"
              />
              <rect x={x + 1.5} y={y + 1.5} width="4" height="4" fill="white" />
              <rect
                x={x + 2.5}
                y={y + 2.5}
                width="2"
                height="2"
                fill="currentColor"
              />
            </g>
          ))}
          {Array.from({ length: 130 }, (_, i) => {
            const x = 11 + (i % 17),
              y = 11 + Math.floor(i / 17) * 2;
            return (
              (i * 7) % 11 < 6 && (
                <rect
                  key={i}
                  x={x % 27}
                  y={y % 27}
                  width="1"
                  height="1"
                  fill="currentColor"
                />
              )
            );
          })}
        </svg>
      }
    </Localized>
  );
}
export function BrowserBar({
  address = "lifecare.kemisto.com",
}: {
  address?: string;
}) {
  return (
    <Localized>
      {
        <div className="browser-bar">
          <div className="browser-dots">
            <i />
            <i />
            <i />
          </div>
          <span>
            <LockKeyhole size={9} />
            {address}
          </span>
          <Globe size={11} />
        </div>
      }
    </Localized>
  );
}
export function MedicineRows({ compact = false }: { compact?: boolean }) {
  return (
    <Localized>
      {
        <div className="medicine-rows">
          {["Dolo 650", "Vitamin C 500mg", "Cetirizine 10mg"]
            .slice(0, compact ? 2 : 3)
            .map((name, i) => (
              <div className="medicine-row" key={name}>
                <span className={`pill-icon p${i}`}>
                  <Pill size={compact ? 13 : 17} />
                </span>
                <div>
                  <strong>{name}</strong>
                  <small>
                    {
                      [
                        "15 tablets · Micro Labs",
                        "10 tablets · Abbott",
                        "10 tablets · Cipla",
                      ][i]
                    }
                  </small>
                </div>
                <span className="stock">
                  <span />
                  In stock
                </span>
              </div>
            ))}
        </div>
      }
    </Localized>
  );
}
export function PharmacyPreview({
  variant = "emerald",
  mini = false,
}: {
  variant?: string;
  mini?: boolean;
}) {
  const design =
    templates.find((item) => item.style === variant) || templates[0];
  return (
    <Localized>
      {
        <div
          className={`pharmacy-preview ${variant} ${mini ? "mini" : ""}`}
          data-mode={design.mode}
          style={
            {
              "--template-color": design.tone,
              "--preview-bg": design.background,
            } as React.CSSProperties
          }
          role="img"
          aria-label="Demonstration pharmacy website with searchable medicine availability, licence information and contact details."
        >
          <BrowserBar />
          <div className="pharmacy-nav">
            <b>
              <Cross size={15} /> LifeCare<span>PHARMACY</span>
            </b>
            <span>Your health. Our priority.</span>
          </div>
          <div className="pharmacy-banner">
            <div>
              <span className="micro-label">YOUR NEIGHBOURHOOD PHARMACY</span>
              <h3>
                {variant === "navy"
                  ? "Care, closer to you."
                  : variant === "olive"
                    ? "Good health starts here."
                    : variant === "purple"
                      ? "Care for your neighbourhood."
                      : "Your health, our everyday commitment."}
              </h3>
              <p>Store hours, medicine availability and directions.</p>
              <span className="preview-button">
                Find your medicine <Search size={11} />
              </span>
            </div>
            {[
              "midnight",
              "forest-night",
              "plum-night",
              "sand",
              "coastal",
              "slate",
            ].includes(variant) ? (
              <img
                className="preview-storefront"
                src="/pharmacy-front.svg"
                alt="Illustrative pharmacy storefront; replace with your branch photo"
                width={620}
                height={456}
                loading="lazy"
              />
            ) : (
              <div className="medicine-art" aria-hidden="true">
                <div className="box-medicine">
                  <Cross />
                  <b>
                    Daily
                    <br />
                    wellness
                  </b>
                  <span>CARE THAT COUNTS</span>
                </div>
                <div className="bottle">
                  <div />
                  <Cross size={23} />
                  <span>Vitamin C</span>
                  <small>DAILY CARE</small>
                </div>
                <div className="leaf l1" />
                <div className="leaf l2" />
              </div>
            )}
          </div>
          <div className="pharmacy-inventory">
            <div className="inventory-heading">
              <b>Check medicine availability</b>
              <small>
                <span />
                Updated 2 minutes ago · Demo
              </small>
            </div>
            <div className="fake-search">
              <Search size={13} />
              Search medicines by name...
            </div>
            <MedicineRows compact={mini} />
          </div>
          <div className="pharmacy-bottom">
            <span>
              <ShieldCheck size={11} /> Licence details published
            </span>
            <span>
              <MapPin size={11} /> Pune, Maharashtra
            </span>
          </div>
        </div>
      }
    </Localized>
  );
}
export function PhonePreview() {
  return (
    <Localized>
      {
        <div
          className="phone-preview"
          role="img"
          aria-label="Demonstration mobile pharmacy website showing medicine availability and pharmacy information."
        >
          <div className="phone-notch" />
          <div className="phone-top">
            <b>9:41</b>
            <span>••• ▰</span>
          </div>
          <div className="phone-brand">
            <Cross size={15} />
            LifeCare Pharmacy
          </div>
          <div className="phone-intro">
            <small>YOUR HEALTH, OUR PRIORITY</small>
            <h3>
              Check medicine
              <br />
              availability.
            </h3>
          </div>
          <div className="phone-content">
            <div className="fake-search">
              <Search size={12} />
              Search medicines
            </div>
            <MedicineRows compact />
            <div className="phone-disclosure">
              <ShieldCheck size={16} />
              <div>
                <b>Your local pharmacy</b>
                <small>Licence & pharmacist details</small>
              </div>
            </div>
            <small>Sample availability · Not live stock</small>
          </div>
          <div className="phone-home" />
        </div>
      }
    </Localized>
  );
}
export function Tick({ children }: { children: React.ReactNode }) {
  return (
    <Localized>
      {
        <span className="tick">
          <Check size={15} />
          {children}
        </span>
      }
    </Localized>
  );
}
