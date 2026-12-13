import { Experience, Header } from "@/components/interactive";
import { MedicineFinder } from "@/components/medicine-search";
import {
  AddressSection,
  Dashboard,
  StoreQR,
  FAQSection,
  Features,
  FinalCTA,
  Footer,
  Hero,
  HowItWorks,
  Integrations,
  PricingSection,
  ProblemSolution,
  Templates,
  Testimonials,
  Transparency,
} from "@/components/sections";
export default function Home() {
  return (
    <Experience>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <MedicineFinder />
        <Hero />
        <ProblemSolution />
        <Features />
        <HowItWorks />
        <Integrations />
        <Templates />
        <Dashboard />
        <StoreQR />
        <Transparency />
        <PricingSection />
        <AddressSection />
        <Testimonials />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Kemisto",
            url: "https://kemisto.com",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "Pharmacy websites and business stock management for Indian medical stores, with validated CSV imports, store profiles, weekly hours, locations, branches, team access and QR downloads. Billing-software connectors and custom domains are not yet available. Page previews use sample data.",
          }),
        }}
      />
    </Experience>
  );
}
