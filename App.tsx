import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { BackToTop } from './components/BackToTop';
import { BirthdayCake } from './components/BirthdayCake';
import { DoodleStickers } from './components/DoodleStickers';
import { FinalSurprise } from './components/FinalSurprise';
import { FriendshipSection } from './components/FriendshipSection';
import { HeroSection } from './components/HeroSection';
import { HundredReasons } from './components/HundredReasons';
import { LetterCollection } from './components/LetterCollection';
import { MemoriesGallery } from './components/MemoriesGallery';
import { MusicToggle } from './components/MusicToggle';
import { Navigation } from './components/Navigation';
import { OpeningEnvelope } from './components/OpeningEnvelope';

export default function App() {
  const [hasOpened, setHasOpened] = useState(false);

  return (
    // reducedMotion="user": people who turned off animations in their OS get a calmer site
    <MotionConfig reducedMotion="user">
      <div className="w-full">
        <AnimatePresence>
          {!hasOpened && <OpeningEnvelope key="envelope" onOpen={() => setHasOpened(true)} />}
        </AnimatePresence>

        {hasOpened && (
          <>
            <Navigation />
            <DoodleStickers />
            <main>
              <HeroSection />
              <MemoriesGallery />
              <LetterCollection />
              <HundredReasons />
              <BirthdayCake />
              <FriendshipSection />
              <FinalSurprise />
            </main>
            <MusicToggle />
            <BackToTop />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
