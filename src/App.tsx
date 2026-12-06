/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RealitySection } from './components/RealitySection';
import { OpportunitySection } from './components/OpportunitySection';
import { BusinessModelSection } from './components/BusinessModelSection';
import { StorySection } from './components/StorySection';
import { CommunitySection } from './components/CommunitySection';
import { SocialProofSection } from './components/SocialProofSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <RealitySection />
        <OpportunitySection />
        <BusinessModelSection />
        <StorySection />
        <CommunitySection />
        <SocialProofSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
