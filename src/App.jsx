import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Header from './components/Header';
import Hero from './sections/Hero';
import SolutionFinder from './sections/SolutionFinder';
import Services from './sections/Services';
import CameraSystems from './sections/CameraSystems';
import FeaturedEquipment from './sections/FeaturedEquipment';
import CameraComparison from './sections/CameraComparison';
import ResolutionEducation from './sections/ResolutionEducation';
import SecurityPreview from './sections/SecurityPreview';
import ResidentialSecurity from './sections/ResidentialSecurity';
import CommercialSecurity from './sections/CommercialSecurity';
import IndustrialSecurity from './sections/IndustrialSecurity';
import AccessControl from './sections/AccessControl';
import RecordingSystems from './sections/RecordingSystems';
import InstallationProcess from './sections/InstallationProcess';
import Maintenance from './sections/Maintenance';
import SecurityPackages from './sections/SecurityPackages';
import PricingInformation from './sections/PricingInformation';
import ResponsibleSurveillance from './sections/ResponsibleSurveillance';
import Industries from './sections/Industries';
import ServiceAreas from './sections/ServiceAreas';
import About from './sections/About';
import Team from './sections/Team';
import WhyChooseUs from './sections/WhyChooseUs';
import BrandStats from './sections/BrandStats';
import SecurityScenarios from './sections/SecurityScenarios';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 800,
      offset: 80,
      easing: 'ease-out-cubic',
      once: true,
      disable: prefersReducedMotion,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFD] text-[#202837]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#373B82] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <SolutionFinder />
        <Services />
        <CameraSystems />
        <FeaturedEquipment />
        <CameraComparison />
        <ResolutionEducation />
        <SecurityPreview />
        <ResidentialSecurity />
        <CommercialSecurity />
        <IndustrialSecurity />
        <AccessControl />
        <RecordingSystems />
        <InstallationProcess />
        <Maintenance />
        <SecurityPackages />
        <PricingInformation />
        <ResponsibleSurveillance />
        <Industries />
        <ServiceAreas />
        <About />
        <Team />
        <WhyChooseUs />
        <BrandStats />
        <SecurityScenarios />
        <Gallery />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
