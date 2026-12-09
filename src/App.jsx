import { useState } from 'react';
import { SmoothScrollProvider } from './scroll/SmoothScrollProvider';
import Navbar from './components/Navbar';
import HeroPortalSection from './components/HeroPortalSection';
import PinnedSuiteSection from './components/PinnedSuiteSection';
import ParallaxBentoSection from './components/ParallaxBentoSection';
import VelocityMarqueeSection from './components/VelocityMarqueeSection';
import ComingSoonModal from './components/ComingSoonModal';

export default function App() {
  const [joinOpen, setJoinOpen] = useState(false);

  return (
    <SmoothScrollProvider>
      <Navbar onOpenJoin={() => setJoinOpen(true)} />
      <main>
        <HeroPortalSection />
        <PinnedSuiteSection />
        <ParallaxBentoSection />
        <VelocityMarqueeSection onOpenJoin={() => setJoinOpen(true)} />
      </main>
      <ComingSoonModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </SmoothScrollProvider>
  );
}
