import {
  Navbar,
  Hero,
  Stats,
  FeaturesSection,
  TestimonialsSection,
  PricingSection,
  FAQSection,
  Footer,
} from '../components';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
