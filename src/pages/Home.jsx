import HeroSection from '../components/home/HeroSection';
import TrustBar from '../components/home/TrustBar';
import TemplateShowcase from '../components/home/TemplateShowcase';
import HowItWorks from '../components/home/HowItWorks';
import Features from '../components/home/Features';
import Pricing from '../components/home/Pricing';
import Testimonials from '../components/home/Testimonials';
import FAQ from '../components/home/FAQ';
import CTABanner from '../components/home/CTABanner';

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <TemplateShowcase />
      <HowItWorks />
      <Features />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTABanner />
    </>
  );
}