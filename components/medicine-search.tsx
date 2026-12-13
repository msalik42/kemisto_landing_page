"use client";
import {
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  LocateFixed,
  LoaderCircle,
  MapPin,
  Phone,
  Search,
  Store,
  X,
} from "lucide-react";
import { LanguageContext } from "./language";
import { translate } from "@/lib/i18n";
import searchHindi from "@/lib/medicine-search-hi.json";
import {
  cleanSearch,
  pageNumbers,
  radii,
  searchHref,
  searchPage,
  storeDirections,
  type MedicineSearchResult,
  type MedicineStore,
} from "@/lib/medicine-search";
import { useMedicineLocation } from "./medicine-location";

function useCopy() {
  const { hindi } = useContext(LanguageContext);
  return {
    hindi,
    t: (value: string) =>
      hindi
        ? (searchHindi as Record<string, string>)[value] ||
          translate(value, "hi")
        : value,
  };
}
export function MedicineSearchForm({
  initialQuery = "",
  initialCity = "",
  radius = 10,
  initialPage = 1,
  onRepeat,
}: {
  initialQuery?: string;
  initialCity?: string;
  radius?: number;
  initialPage?: number;
  onRepeat?: () => void;
}) {
  const { t } = useCopy(),
    router = useRouter(),
    id = useId();
  const location = useMedicineLocation();
  const [q, setQ] = useState(initialQuery),
    [city, setCity] = useState(initialCity),
    [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setQ(initialQuery);
    setCity(initialCity);
    setError("");
  }, [initialQuery, initialCity]);
  function submit(event: FormEvent) {
    event.preventDefault();
    const term = cleanSearch(q),
      area = cleanSearch(city);
    if (term.length < 2) {
      setError("Enter at least two characters of the medicine name.");
      input.current?.focus();
      return;
    }
    setError("");
    if (area) location.clear();
    if (
      term === initialQuery &&
      area === initialCity &&
      initialPage === 1 &&
      onRepeat
    )
      onRepeat();
    else router.push(searchHref(term, area, 1, radius));
  }
  async function locate() {
    if (!(await location.locate())) return;
    setCity("");
    if (onRepeat && cleanSearch(q).length >= 2) {
      if (cleanSearch(q) === initialQuery && !initialCity && initialPage === 1)
        onRepeat();
      else router.push(searchHref(cleanSearch(q), "", 1, radius));
    }
  }
  return (
    <form className="medicine-search-form" onSubmit={submit} noValidate>
      <div className="medicine-search-fields">
        <div className="medicine-query-field">
          <label htmlFor={id + "-medicine"}>{t("Medicine name")}</label>
          <div className="medicine-input-wrap">
            <Search size={19} aria-hidden="true" />
            <input
              id={id + "-medicine"}
              ref={input}
              name="q"
              value={q}
              maxLength={100}
              placeholder={t("e.g. Paracetamol")}
              autoComplete="off"
              required
              aria-invalid={!!error}
              aria-describedby={error ? id + "-error" : undefined}
              onChange={(event) => {
                setQ(event.target.value);
                setError("");
              }}
            />
          </div>
        </div>
        <div className="medicine-city-field">
          <label htmlFor={id + "-city"}>{t("City or area (optional)")}</label>
          <div className="medicine-input-wrap">
            <MapPin size={18} aria-hidden="true" />
            <input
              id={id + "-city"}
              name="city"
              value={city}
              maxLength={100}
              placeholder={t("e.g. Pune")}
              autoComplete="address-level2"
              onChange={(event) => setCity(event.target.value)}
            />
          </div>
        </div>
        <button
          type="submit"
          className="button primary medicine-submit"
          disabled={location.locating}
        >
          {t("Find stores")}
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="medicine-location-row">
        <button
          className="medicine-location-button"
          type="button"
          onClick={locate}
          disabled={location.locating}
        >
          {location.locating ? (
            <LoaderCircle
              className="medicine-spinner"
              size={17}
              aria-hidden="true"
            />
          ) : (
            <LocateFixed size={17} aria-hidden="true" />
          )}
          {t(
            location.locating ? "Finding your location..." : "Use my location",
          )}
        </button>
        {location.location && !city && (
          <span className="medicine-location-active">
            <Check size={15} aria-hidden="true" />
            {t("Using your current location")}
            <button
              type="button"
              onClick={location.clear}
              aria-label={t("Clear location")}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </span>
        )}
        {!location.location && !location.locating && !location.error && (
          <span className="medicine-location-help">
            {t("Share your location to find the closest stores.")}
          </span>
        )}
      </div>
      {error && (
        <p id={id + "-error"} className="medicine-search-error" role="alert">
          {t(error)}
        </p>
      )}
      {location.error && (
        <p className="medicine-search-error" role="status">
          {t(location.error)}
        </p>
      )}
    </form>
  );
}
export function MedicineFinder() {
  const { t } = useCopy();
  return (
    <section
      className="medicine-finder"
      id="find-medicine"
      aria-labelledby="medicine-finder-title"
    >
      <div className="container medicine-finder-layout">
        <div className="medicine-finder-copy">
          <p className="print-label">{t("For customers")}</p>
          <h2 id="medicine-finder-title">{t("Find medicines near you.")}</h2>
          <p>{t("Search medicine availability at local pharmacies.")}</p>
        </div>
        <div>
          <MedicineSearchForm />
          <a className="medicine-owners-link" href="#home">
            {t("Own a pharmacy? Put your store online")}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function PharmacyResult({ store }: { store: MedicineStore }) {
  const { t, hindi } = useCopy();
  const distance =
    store.distanceKm === null
      ? ""
      : store.distanceKm < 1
        ? Math.round(store.distanceKm * 1000) + " m"
        : new Intl.NumberFormat(hindi ? "hi-IN" : "en-IN", {
            maximumFractionDigits: 1,
          }).format(store.distanceKm) + " km";
  const updated = store.stockUpdatedAt
    ? new Intl.DateTimeFormat(hindi ? "hi-IN" : "en-IN", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "short",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(store.stockUpdatedAt))
    : null;
  return (
    <article className="medicine-store-result">
      <div className="medicine-store-heading">
        <span className="medicine-store-icon">
          <Store size={23} aria-hidden="true" />
        </span>
        <div>
          <h2>
            <a href={store.websiteUrl} rel="noreferrer">
              {store.name}
            </a>
          </h2>
          <p>
            <MapPin size={15} aria-hidden="true" />
            {[store.address, store.city].filter(Boolean).join(", ") ||
              t("Contact the pharmacy for its address.")}
          </p>
        </div>
        <div className="medicine-store-badges">
          {distance && (
            <span>
              {distance} {t("away")}
            </span>
          )}
          {store.sample && (
            <span className="medicine-sample-label">
              {t("Sample pharmacy")}
            </span>
          )}
        </div>
      </div>
      <ul
        className="medicine-stock-matches"
        aria-label={t("Matching in-stock medicines")}
      >
        {store.medicines.map((medicine, index) => (
          <li key={medicine.name + ":" + index}>
            <div>
              <strong>{medicine.name}</strong>
              {medicine.pack && <span>{medicine.pack}</span>}
            </div>
            <div>
              {medicine.price !== null &&
                Number.isFinite(Number(medicine.price)) && (
                  <span className="medicine-price">
                    {new Intl.NumberFormat(hindi ? "hi-IN" : "en-IN", {
                      style: "currency",
                      currency: "INR",
                      maximumFractionDigits: 2,
                    }).format(Number(medicine.price))}
                  </span>
                )}
              <span className="medicine-in-stock">
                <Check size={14} aria-hidden="true" />
                {t("In stock")}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="medicine-store-footer">
        <p>
          <Clock3 size={15} aria-hidden="true" />
          {t(updated ? "Stock updated" : "Stock update not provided")}
          {updated && <span>{updated} IST</span>}
        </p>
        <div>
          {store.phone && (
            <a
              className="medicine-contact-link"
              href={"tel:" + store.phone.replace(/[^+\d]/g, "")}
            >
              <Phone size={16} aria-hidden="true" />
              {t("Call store")}
            </a>
          )}
          <a
            className="medicine-contact-link"
            href={storeDirections(store)}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={16} aria-hidden="true" />
            {t("Directions")}
          </a>
          <a
            className="button secondary medicine-visit-link"
            href={store.websiteUrl}
            rel="noreferrer"
          >
            {t("View pharmacy")}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function MedicineResults() {
  const params = useSearchParams(),
    router = useRouter(),
    { t } = useCopy(),
    { location, clear } = useMedicineLocation();
  const q = cleanSearch(params.get("q")),
    city = cleanSearch(params.get("city")),
    page = searchPage(params.get("page"));
  const requestedRadius = Number(params.get("radius") || 10),
    radius = radii.includes(requestedRadius as (typeof radii)[number])
      ? requestedRadius
      : 10;
  const [result, setResult] = useState<MedicineSearchResult | null>(null),
    [loading, setLoading] = useState(false),
    [error, setError] = useState(""),
    [revision, setRevision] = useState(0);
  const latitude = city ? undefined : location?.latitude,
    longitude = city ? undefined : location?.longitude;
  useEffect(() => {
    setResult(null);
    setError("");
    if (q.length < 2) {
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    fetch("/api/medicine-search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "omit",
      cache: "no-store",
      body: JSON.stringify({
        q,
        city,
        page,
        radiusKm: radius,
        ...(latitude !== undefined ? { latitude, longitude } : {}),
      }),
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok)
          throw new Error(
            response.status === 429
              ? "Too many searches. Please try again shortly."
              : "We couldn't load pharmacies. Please try again.",
          );
        return response.json() as Promise<MedicineSearchResult>;
      })
      .then((data) => {
        if (!controller.signal.aborted) {
          setResult(data);
          if (data.page !== page)
            router.replace(searchHref(q, city, data.page, radius));
        }
      })
      .catch((failure) => {
        if (!controller.signal.aborted) setError((failure as Error).message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [q, city, page, radius, latitude, longitude, revision, router]);
  const nearby = latitude !== undefined;
  const pages = result ? pageNumbers(result.page, result.totalPages) : [];
  return (
    <div className="container medicine-results-layout">
      <Link href="/" className="medicine-back-link">
        <ArrowLeft size={16} aria-hidden="true" />
        {t("Back to home")}
      </Link>
      <header className="medicine-results-intro">
        <p className="print-label">{t("Medicine availability")}</p>
        <h1>{t("Find your medicine.")}</h1>
        <p>{t("See which pharmacies have it, then contact the store.")}</p>
      </header>
      <div className="medicine-results-search">
        <MedicineSearchForm
          initialQuery={q}
          initialCity={city}
          initialPage={page}
          radius={radius}
          onRepeat={() => setRevision((value) => value + 1)}
        />
      </div>
      {q.length >= 2 && (
        <div className="medicine-result-toolbar">
          <div>
            <h2>
              {t("Results for")} <span>“{q}”</span>
            </h2>
            <p>
              {city ? (
                <>
                  {t("City or area")}: {city}
                </>
              ) : nearby ? (
                t("Nearest stores first")
              ) : (
                t("Add your location or city to narrow these results.")
              )}
            </p>
          </div>
          {nearby && (
            <label className="medicine-radius">
              <span>{t("Within")}</span>
              <select
                aria-label={t("Search distance")}
                value={radius}
                onChange={(event) =>
                  router.push(searchHref(q, "", 1, Number(event.target.value)))
                }
              >
                {radii.map((value) => (
                  <option key={value} value={value}>
                    {value} km
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}
      <section
        className="medicine-results"
        aria-label={t("Pharmacy search results")}
        aria-busy={loading}
      >
        {loading && (
          <div className="medicine-loading" role="status">
            <LoaderCircle
              className="medicine-spinner"
              size={22}
              aria-hidden="true"
            />
            {t("Searching pharmacy stock...")}
          </div>
        )}
        {error && (
          <div className="medicine-empty" role="alert">
            <h2>{t("Search is temporarily unavailable.")}</h2>
            <p>{t(error)}</p>
            <button
              className="button secondary"
              onClick={() => setRevision((value) => value + 1)}
            >
              {t("Try again")}
            </button>
          </div>
        )}
        {!loading && !error && q.length < 2 && (
          <div className="medicine-empty">
            <Search size={28} aria-hidden="true" />
            <h2>{t("Start with a medicine name.")}</h2>
            <p>{t("Enter at least two characters of the medicine name.")}</p>
          </div>
        )}
        {!loading && result && (
          <>
            <p className="medicine-result-count" role="status">
              <strong>{result.total}</strong> {t("pharmacies found")}
              {result.mode === "nearby" && (
                <span>
                  {" "}
                  · {t("within")} {result.radiusKm} km
                </span>
              )}
            </p>
            {result.stores.map((store) => (
              <PharmacyResult key={store.slug} store={store} />
            ))}
            {!result.stores.length && (
              <div className="medicine-empty">
                <Store size={28} aria-hidden="true" />
                <h2>{t("No matching pharmacies found.")}</h2>
                <p>
                  {t(
                    "Try another medicine name, a different city or a wider distance.",
                  )}
                </p>
                {nearby && (
                  <>
                    <p>
                      {t(
                        "Stores without a map location are included when you search by city.",
                      )}
                    </p>
                    <button
                      className="button secondary"
                      type="button"
                      onClick={clear}
                    >
                      {t("Search by city instead")}
                    </button>
                  </>
                )}
              </div>
            )}
            {result.totalPages > 1 && (
              <nav
                className="medicine-pagination"
                aria-label={t("Search results pages")}
              >
                {result.page > 1 && (
                  <Link
                    href={searchHref(q, city, result.page - 1, radius)}
                    aria-label={t("Previous page")}
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </Link>
                )}
                {pages[0] > 1 && (
                  <>
                    <Link href={searchHref(q, city, 1, radius)}>1</Link>
                    {pages[0] > 2 && <span>…</span>}
                  </>
                )}
                {pages.map((value) => (
                  <Link
                    key={value}
                    href={searchHref(q, city, value, radius)}
                    aria-current={value === result.page ? "page" : undefined}
                  >
                    {value}
                  </Link>
                ))}
                {pages[pages.length - 1] < result.totalPages && (
                  <>
                    {pages[pages.length - 1] < result.totalPages - 1 && (
                      <span>…</span>
                    )}
                    <Link href={searchHref(q, city, result.totalPages, radius)}>
                      {result.totalPages}
                    </Link>
                  </>
                )}
                {result.page < result.totalPages && (
                  <Link
                    href={searchHref(q, city, result.page + 1, radius)}
                    aria-label={t("Next page")}
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </Link>
                )}
              </nav>
            )}
          </>
        )}
      </section>
      <aside className="medicine-search-note">
        <p>
          {t(
            "Stock is reported by each pharmacy and can change. Call before visiting.",
          )}
        </p>
        {nearby && <p>{t("Distances are straight-line estimates.")}</p>}
      </aside>
    </div>
  );
}
