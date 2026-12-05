import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { GrainOverlay } from '@/src/components/GrainOverlay';
import { IntroLoader } from '@/src/components/IntroLoader';
import { Navbar } from '@/src/components/Navbar';
import { Hero } from '@/src/components/Hero';
import { Story } from '@/src/components/Story';
import { StatementBand } from '@/src/components/StatementBand';
import { SelectedWork } from '@/src/components/SelectedWork';
import { AboutSection } from '@/src/components/AboutSection';
import { ResumeSection } from '@/src/components/ResumeSection';
import { FaqSection } from '@/src/components/FaqSection';
import { ContactFooter } from '@/src/components/ContactFooter';
import { CustomCursor } from '@/src/components/CustomCursor';

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [heroVisualReady, setHeroVisualReady] = useState(false);
  const [replayTrigger, setReplayTrigger] = useState(0);

  useEffect(() => {
    let active = true;

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready
        .then(() => {
          if (active) setFontsLoaded(true);
        })
        .catch(() => {
          if (active) setFontsLoaded(true);
        });
    } else {
      setFontsLoaded(true);
    }

    const safetyTimer = window.setTimeout(() => {
      if (active) setFontsLoaded(true);
    }, 1800);

    return () => {
      active = false;
      window.clearTimeout(safetyTimer);
    };
  }, []);

  const handlePortraitReady = useCallback(() => {
    setHeroVisualReady(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    // Intro sequence finished; hero is revealed underneath
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setReplayTrigger((prev) => prev + 1);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-background text-foreground">
        <GrainOverlay />
        <CustomCursor />

        <IntroLoader
          fontsLoaded={fontsLoaded}
          heroVisualReady={heroVisualReady}
          replayTrigger={replayTrigger}
          onComplete={handleIntroComplete}
        />

        <Navbar />

        <main>
          <Hero onPortraitReady={handlePortraitReady} />
          <Story />
          <StatementBand />
          <SelectedWork />
          <AboutSection />
          <ResumeSection />
          <FaqSection />
        </main>

        <ContactFooter onReplayIntro={handleReplayIntro} />
      </div>
    </MotionConfig>
  );
}
