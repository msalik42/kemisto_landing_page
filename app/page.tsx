import { Experience, Header } from "@/components/interactive";
import {
  AddressSection,
  Dashboard,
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
        <Hero />
        <ProblemSolution />
        <Features />
        <HowItWorks />
        <Integrations />
        <Templates />
        <Dashboard />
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
              "Pharmacy website and inventory synchronisation platform for Indian medical stores. Product demonstration; availability and commercial plans are illustrative.",
          }),
        }}
      />
    </Experience>
  );
}
