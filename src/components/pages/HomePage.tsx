'use client';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import PartnerMarquee from '@/components/home/PartnerMarquee';
import ProfessionalSummary from '@/components/home/ProfessionalSummary';
import Species from '@/components/home/Species';
import StatsBand from '@/components/home/StatsBand';
import VisionMission from '@/components/home/VisionMission';
import PhotoBand from '@/components/home/PhotoBand';
import Products from '@/components/home/Products';
import Faq from '@/components/home/Faq';
import Contact from '@/components/home/Contact';
import { LanguageProvider } from '@/context/LanguageContext';
import { MotionRoot } from '@/components/motion/Motion';

import type { Lang } from '@/lib/i18n';

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <LanguageProvider lang={lang}>
      <MotionRoot>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-grow">
            <Hero />
            {/* desktop: under the hero; mobile: inside the hero, above the photo */}
            <PartnerMarquee className="hidden lg:block" />
            <ProfessionalSummary />
            <StatsBand />
            <Species />
            <VisionMission />
            <PhotoBand />
            <Products />
            <Faq />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionRoot>
    </LanguageProvider>
  );
}
