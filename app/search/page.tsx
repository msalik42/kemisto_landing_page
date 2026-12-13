import { Suspense } from "react";
import { Experience, Header } from "@/components/interactive";
import { Footer } from "@/components/sections";
import { MedicineResults } from "@/components/medicine-search";
export const metadata = {
  title: "Find medicine near you | Kemisto",
  description:
    "Search published pharmacy stock by medicine name. Find nearby stores or search by city, then contact the pharmacy.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Find medicine near you | Kemisto",
    url: "https://kemisto.com/search",
  },
};
export default function SearchPage() {
  return (
    <Experience pageTitle="search">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header homePage={false} />
      <main id="main-content" className="medicine-search-page">
        <Suspense
          fallback={
            <div className="container medicine-loading" role="status">
              Loading medicine search...
            </div>
          }
        >
          <MedicineResults />
        </Suspense>
      </main>
      <Footer homePage={false} />
    </Experience>
  );
}
