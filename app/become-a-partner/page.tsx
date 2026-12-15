import { Experience, Header } from "@/components/interactive";
import { Footer } from "@/components/sections";
import PartnerApplication from "@/components/partner-application";
export const metadata = {
  title: "Become a Partner | Kemisto",
  description:
    "Apply to help medical stores in Uttar Pradesh get online with Kemisto. Share your city, sales experience and availability for an interview.",
  alternates: { canonical: "/become-a-partner" },
  openGraph: {
    title: "Become a Kemisto Partner in Uttar Pradesh",
    url: "https://kemisto.com/become-a-partner",
  },
};
export default function PartnerPage() {
  return (
    <Experience pageTitle="partner">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header homePage={false} />
      <main id="main-content">
        <PartnerApplication />
      </main>
      <Footer homePage={false} />
    </Experience>
  );
}
