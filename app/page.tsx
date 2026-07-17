import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Features from "@/components/Features";
import ProductShowcase from "@/components/ProductShowcase";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import NeuralThread from "@/components/NeuralThread";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NexaAI",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "NexaAI is an AI-powered automation platform that helps teams automate workflows, analyze data in real time, and collaborate faster.",
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "19",
    priceCurrency: "USD",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustedBy />
        <NeuralThread />
        <Features />
        <ProductShowcase />
        <NeuralThread />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
