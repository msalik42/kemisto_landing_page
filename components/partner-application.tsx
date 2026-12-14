"use client";
import { useContext, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  Store,
  Laptop,
  LoaderCircle,
} from "lucide-react";
import { LanguageContext } from "./language";
import copy from "@/lib/partner-hi.json";
type Locations = {
  country: { id: number; name: string };
  state: { id: number; name: string };
  cities: { id: number; name: string }[];
};
const skills = [
  "Field sales",
  "Software demos",
  "Pharmacy relationships",
  "Website setup",
  "Excel / CSV",
  "Customer training",
];
const initial = {
  fullName: "",
  email: "",
  phone: "",
  cityId: "",
  locality: "",
  pincode: "",
  coverage: "",
  experience: "New to this work",
  skills: [] as string[],
  hasLaptop: "",
  canTravel: "",
  availability: "Flexible",
  introduction: "",
  consent: false,
  upResident: false,
};
export default function PartnerApplication() {
  const { hindi } = useContext(LanguageContext);
  const t = (s: string) =>
    (hindi ? (copy as Record<string, string>)[s] : undefined) || s;
  const [data, setData] = useState(initial),
    [step, setStep] = useState(0),
    [locations, setLocations] = useState<Locations | null>(null),
    [locationError, setLocationError] = useState(false),
    [reload, setReload] = useState(0),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [reference, setReference] = useState("");
  const heading = useRef<HTMLHeadingElement>(null),
    submission = useRef("");
  useEffect(() => {
    if (reference) heading.current?.focus();
  }, [reference]);
  const previousStep = useRef(0),
    submitLock = useRef(false);
  useEffect(() => {
    let active = true;
    setLocationError(false);
    fetch("/api/partner-locations", {
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    })
      .then(async (r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((value) => {
        if (active) setLocations(value);
      })
      .catch(() => {
        if (active) setLocationError(true);
      });
    return () => {
      active = false;
    };
  }, [reload]);
  useEffect(() => {
    if (previousStep.current !== step) {
      heading.current?.focus();
      previousStep.current = step;
    }
  }, [step]);
  function field<K extends keyof typeof initial>(
    key: K,
    value: (typeof initial)[K],
  ) {
    setData((d) => ({ ...d, [key]: value }));
    setError("");
    submission.current = "";
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (step < 2) {
      setStep(step + 1);
      return;
    }
    if (submitLock.current || !locations) return;
    submitLock.current = true;
    setBusy(true);
    setError("");
    submission.current ||= crypto.randomUUID();
    try {
      const response = await fetch("/api/partner-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          submissionKey: submission.current,
          countryId: locations.country.id,
          stateId: locations.state.id,
          cityId: Number(data.cityId),
          hasLaptop: data.hasLaptop === "yes",
          canTravel: data.canTravel === "yes",
        }),
        signal: AbortSignal.timeout(20000),
      });
      const value = await response.json();
      if (!response.ok)
        throw Error(
          value.message ||
            "Could not submit your application. Please try again.",
        );
      setReference(value.reference);
      heading.current?.focus();
    } catch (failure) {
      setError(
        (failure as Error).name === "TimeoutError"
          ? "The request timed out. Please try again; your details are still here."
          : (failure as Error).message,
      );
    } finally {
      submitLock.current = false;
      setBusy(false);
    }
  }
  const city = locations?.cities.find((c) => c.id === Number(data.cityId));
  return (
    <div className="partner-page container">
      <header className="partner-intro">
        <p className="eyebrow">
          <MapPin size={16} aria-hidden="true" />
          {t("Uttar Pradesh only")}
        </p>
        <h1>{t("Help your city's pharmacies get online.")}</h1>
        <p>
          {t(
            "Become a Kemisto partner and earn commission for each medical store you successfully onboard. Commission rates and payment terms will be agreed during partner onboarding.",
          )}
        </p>
      </header>
      <div className="partner-layout">
        <aside className="partner-role">
          <h2>{t("What you will help with")}</h2>
          <div>
            <Store size={22} aria-hidden="true" />
            <p>
              <strong>{t("Meet local medical stores")}</strong>
              <span>
                {t(
                  "Explain Kemisto, give product demos and help owners choose a plan.",
                )}
              </span>
            </p>
          </div>
          <div>
            <Laptop size={22} aria-hidden="true" />
            <p>
              <strong>{t("Help with setup")}</strong>
              <span>
                {t(
                  "Set up store details, import stock and show the team how to use their website.",
                )}
              </span>
            </p>
          </div>
          <div className="partner-process">
            <h3>{t("What happens next?")}</h3>
            <p>
              {t(
                "We review applications, speak with shortlisted applicants and select partners city by city.",
              )}
            </p>
            <p>
              {t(
                "Submitting an application does not guarantee selection, earnings or an exclusive territory.",
              )}
            </p>
          </div>
        </aside>
        <section
          className="partner-form-card"
          aria-labelledby="partner-form-title"
        >
          {reference ? (
            <div className="partner-success">
              <Check size={32} aria-hidden="true" />
              <h2 id="partner-form-title" tabIndex={-1} ref={heading}>
                {t("Application received")}
              </h2>
              <p>
                {t(
                  "Thank you. Our team will review your details and may contact you for an interview.",
                )}
              </p>
              <p>
                {t("Your reference")}
                <strong className="partner-reference">{reference}</strong>
              </p>
              <Link className="button primary" href="/">
                {t("Back to home")}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <>
              <ol
                className="partner-steps"
                aria-label={t("Application progress")}
              >
                {["About you", "Your experience", "Review"].map((label, i) => (
                  <li
                    key={label}
                    aria-current={step === i ? "step" : undefined}
                  >
                    <span>
                      {i < step ? (
                        <Check size={16} aria-hidden="true" />
                      ) : (
                        i + 1
                      )}
                    </span>
                    {t(label)}
                  </li>
                ))}
              </ol>
              <h2 id="partner-form-title" ref={heading} tabIndex={-1}>
                {t(
                  [
                    "Let's start with you.",
                    "Tell us about your work.",
                    "Check your application.",
                  ][step],
                )}
              </h2>
              <p className="partner-form-note">
                {t(
                  step === 2
                    ? "Review your details before sending. You can go back to make changes."
                    : "Fields marked * are required.",
                )}
              </p>
              <form onSubmit={submit} aria-busy={busy}>
                <fieldset disabled={busy} className="partner-fields">
                  {step === 0 && (
                    <>
                      <label>
                        {t("Full name")} *
                        <input
                          required
                          minLength={2}
                          maxLength={120}
                          autoComplete="name"
                          value={data.fullName}
                          onChange={(e) => field("fullName", e.target.value)}
                        />
                      </label>
                      <div className="partner-two">
                        <label>
                          {t("Mobile number")} *
                          <span className="partner-phone">
                            <span>+91</span>
                            <input
                              type="tel"
                              inputMode="tel"
                              autoComplete="tel-national"
                              required
                              pattern="[6-9][0-9]{9}"
                              maxLength={10}
                              title={t(
                                "Enter a 10-digit Indian mobile number.",
                              )}
                              value={data.phone}
                              onChange={(e) =>
                                field(
                                  "phone",
                                  e.target.value
                                    .replace(/\D/g, "")
                                    .slice(0, 10),
                                )
                              }
                            />
                          </span>
                        </label>
                        <label>
                          {t("Email")} *
                          <input
                            type="email"
                            required
                            maxLength={254}
                            autoComplete="email"
                            value={data.email}
                            onChange={(e) => field("email", e.target.value)}
                          />
                        </label>
                      </div>
                      <div className="partner-two">
                        <label>
                          {t("Country")}
                          <input
                            readOnly
                            value="India"
                            autoComplete="country-name"
                          />
                        </label>
                        <label>
                          {t("State")}
                          <input
                            readOnly
                            value="Uttar Pradesh"
                            autoComplete="address-level1"
                          />
                        </label>
                      </div>
                      <label>
                        {t("City / town")} *
                        <select
                          required
                          disabled={!locations}
                          value={data.cityId}
                          onChange={(e) => field("cityId", e.target.value)}
                          autoComplete="address-level2"
                        >
                          <option value="">
                            {t(
                              locations
                                ? "Select your city / town"
                                : "Loading cities...",
                            )}
                          </option>
                          {locations?.cities.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </label>
                      {locationError && (
                        <div role="alert">
                          <p>{t("Could not load cities. Please try again.")}</p>
                          <button
                            type="button"
                            className="partner-text-button"
                            onClick={() => setReload((x) => x + 1)}
                          >
                            {t("Retry")}
                          </button>
                        </div>
                      )}
                      <div className="partner-two">
                        <label>
                          {t("Area / locality")}
                          <input
                            maxLength={160}
                            autoComplete="address-line1"
                            value={data.locality}
                            onChange={(e) => field("locality", e.target.value)}
                          />
                        </label>
                        <label>
                          {t("PIN code")}
                          <input
                            inputMode="numeric"
                            autoComplete="postal-code"
                            maxLength={6}
                            pattern="[1-9][0-9]{5}|"
                            value={data.pincode}
                            onChange={(e) =>
                              field(
                                "pincode",
                                e.target.value.replace(/\D/g, "").slice(0, 6),
                              )
                            }
                          />
                        </label>
                      </div>
                      <label>
                        {t("Other UP towns you can cover")}
                        <input
                          maxLength={500}
                          value={data.coverage}
                          onChange={(e) => field("coverage", e.target.value)}
                        />
                      </label>
                      <label className="partner-check">
                        <input
                          type="checkbox"
                          required
                          checked={data.upResident}
                          onChange={(e) =>
                            field("upResident", e.target.checked)
                          }
                        />
                        <span>
                          {t(
                            "I live in Uttar Pradesh and am applying to work with stores here.",
                          )}{" "}
                          *
                        </span>
                      </label>
                    </>
                  )}
                  {step === 1 && (
                    <>
                      <label>
                        {t("Relevant sales or onboarding experience")} *
                        <select
                          value={data.experience}
                          onChange={(e) => field("experience", e.target.value)}
                        >
                          {[
                            "New to this work",
                            "Less than 1 year",
                            "1-3 years",
                            "3+ years",
                          ].map((s) => (
                            <option key={s} value={s}>
                              {t(s)}
                            </option>
                          ))}
                        </select>
                      </label>
                      <fieldset className="partner-skills">
                        <legend>{t("Skills you can bring")}</legend>
                        {skills.map((skill) => (
                          <label className="partner-check" key={skill}>
                            <input
                              type="checkbox"
                              checked={data.skills.includes(skill)}
                              onChange={(e) =>
                                field(
                                  "skills",
                                  e.target.checked
                                    ? [...data.skills, skill]
                                    : data.skills.filter((s) => s !== skill),
                                )
                              }
                            />
                            <span>{t(skill)}</span>
                          </label>
                        ))}
                      </fieldset>
                      <div className="partner-two">
                        {(
                          [
                            ["hasLaptop", "Do you have a laptop?"],
                            ["canTravel", "Can you visit stores locally?"],
                          ] as const
                        ).map(([key, label]) => (
                          <label key={key}>
                            {t(label)} *
                            <select
                              required
                              value={data[key]}
                              onChange={(e) => field(key, e.target.value)}
                            >
                              <option value="">{t("Choose an option")}</option>
                              <option value="yes">{t("Yes")}</option>
                              <option value="no">{t("No")}</option>
                            </select>
                          </label>
                        ))}
                      </div>
                      <label>
                        {t("Availability")} *
                        <select
                          value={data.availability}
                          onChange={(e) =>
                            field("availability", e.target.value)
                          }
                        >
                          {["Part time", "Full time", "Flexible"].map((s) => (
                            <option key={s} value={s}>
                              {t(s)}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label>
                        {t("How would you help medical stores in your city?")} *
                        <textarea
                          required
                          minLength={20}
                          maxLength={1500}
                          rows={4}
                          value={data.introduction}
                          onChange={(e) =>
                            field("introduction", e.target.value)
                          }
                          aria-describedby="partner-intro-help"
                        />
                      </label>
                      <p id="partner-intro-help" className="partner-hint">
                        {t(
                          "A few sentences about your experience, local contacts or approach. 20-1,500 characters.",
                        )}
                      </p>
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <dl className="partner-review">
                        <div>
                          <dt>{t("Contact")}</dt>
                          <dd>
                            <strong>{data.fullName}</strong>
                            <span>{data.email}</span>
                            <span>+91 {data.phone}</span>
                          </dd>
                        </div>
                        <div>
                          <dt>{t("Location")}</dt>
                          <dd>
                            {[
                              data.locality,
                              city?.name,
                              "Uttar Pradesh",
                              data.pincode,
                            ]
                              .filter(Boolean)
                              .join(", ")}
                            {data.coverage && (
                              <span>
                                {t("Other UP towns you can cover")}:{" "}
                                {data.coverage}
                              </span>
                            )}
                          </dd>
                        </div>
                        <div>
                          <dt>{t("Experience")}</dt>
                          <dd>
                            {t(data.experience)}
                            <span>
                              {data.skills.map(t).join(", ") ||
                                t("No skills selected")}
                            </span>
                          </dd>
                        </div>
                        <div>
                          <dt>{t("Availability")}</dt>
                          <dd>
                            {t(data.availability)}
                            <span>
                              {t("Laptop")}:{" "}
                              {t(data.hasLaptop === "yes" ? "Yes" : "No")} /{" "}
                              {t("Local travel")}:{" "}
                              {t(data.canTravel === "yes" ? "Yes" : "No")}
                            </span>
                          </dd>
                        </div>
                        <div>
                          <dt>{t("Your introduction")}</dt>
                          <dd>{data.introduction}</dd>
                        </div>
                      </dl>
                      <label className="partner-check">
                        <input
                          type="checkbox"
                          required
                          checked={data.consent}
                          onChange={(e) => field("consent", e.target.checked)}
                        />
                        <span>
                          {t(
                            "I agree that Kemisto may store and review my application and contact me by phone, WhatsApp or email about this application and interviews.",
                          )}{" "}
                          *
                        </span>
                      </label>
                      <p className="partner-hint">
                        {t(
                          "Only Kemisto's authorised reviewers can access applications. Do not include identity documents or financial information.",
                        )}
                      </p>
                    </>
                  )}
                </fieldset>
                <p className="partner-error" role="alert">
                  {t(error)}
                </p>
                <div className="partner-form-actions">
                  {step > 0 ? (
                    <button
                      className="button outline"
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        setStep(step - 1);
                        setError("");
                      }}
                    >
                      <ArrowLeft size={17} aria-hidden="true" />
                      {t("Back")}
                    </button>
                  ) : (
                    <span>{t("No account needed")}</span>
                  )}
                  <button
                    className="button primary"
                    type="submit"
                    disabled={busy || !locations}
                  >
                    {busy ? (
                      <LoaderCircle
                        className="partner-spinner"
                        size={18}
                        aria-hidden="true"
                      />
                    ) : null}
                    {t(
                      busy
                        ? "Sending..."
                        : step === 2
                          ? "Send application"
                          : "Continue",
                    )}
                    {!busy && <ArrowRight size={17} aria-hidden="true" />}
                  </button>
                </div>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
