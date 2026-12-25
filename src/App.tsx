import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { IntroLoader } from './components/IntroLoader';
import { ScrollProgress } from './components/ScrollProgress';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { BrandStory } from './components/BrandStory';
import { SignatureDrinks } from './components/SignatureDrinks';
import { CoffeeExperience } from './components/CoffeeExperience';
import { GallerySection } from './components/GallerySection';
import { VisitUsSection } from './components/VisitUsSection';
import { Footer } from './components/Footer';
import {
  OrderPreviewDrawer,
  type PreviewTrayItem,
} from './components/OrderPreviewDrawer';
import type { SignatureDrink } from './data/cafeData';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [trayItems, setTrayItems] = useState<PreviewTrayItem[]>([]);

  const handleAddToPreview = (drink: SignatureDrink) => {
    setTrayItems((prev) => {
      const existing = prev.find((item) => item.drink.id === drink.id);
      if (existing) {
        return prev.map((item) =>
          item.drink.id === drink.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { drink, quantity: 1 }];
    });
    setDrawerOpen(true);
  };

  const handleIncrement = (id: string) => {
    setTrayItems((prev) =>
      prev.map((item) =>
        item.drink.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const handleDecrement = (id: string) => {
    setTrayItems((prev) =>
      prev
        .map((item) =>
          item.drink.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemove = (id: string) => {
    setTrayItems((prev) => prev.filter((item) => item.drink.id !== id));
  };

  const previewCount = trayItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain min-h-screen bg-cream text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-espresso focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:tracking-widest focus:text-cream focus:uppercase"
        >
          Skip to main content
        </a>

        {/* Curtain Intro Loader (plays once on initial visit) */}
        <AnimatePresence>
          {!introDone && <IntroLoader onComplete={() => setIntroDone(true)} />}
        </AnimatePresence>

        {/* Subtle Top Scroll Progress Hairline */}
        <ScrollProgress />

        {/* Signature Wide Floating Orange-Framed Poster Stage (Announcement + Navbar + Hero) */}
        <div className="orange-stage-frame flex min-h-[100svh] items-stretch justify-center p-2.5 sm:p-3.5 lg:p-4">
          <div className="poster-grid-lines mx-auto flex w-full max-w-[1720px] flex-col overflow-hidden rounded-[22px] bg-stage shadow-[0_26px_70px_rgba(75,29,13,0.26)] sm:rounded-[28px] lg:rounded-[32px]">
            <AnnouncementBar
              visible={showAnnouncement}
              onDismiss={() => setShowAnnouncement(false)}
            />
            <Navbar
              onOpenOrderPreview={() => setDrawerOpen(true)}
              previewCount={previewCount}
            />
            <HeroSection ready={introDone} />
          </div>
        </div>

        {/* Origin & Roastery Ticker */}
        <MarqueeStrip />

        <main id="main-content">
          <SignatureDrinks onAddToPreview={handleAddToPreview} />
          <BrandStory />
          <CoffeeExperience />
          <GallerySection />
          <VisitUsSection />
        </main>

        <Footer />

        <OrderPreviewDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          items={trayItems}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onRemove={handleRemove}
          onClear={() => setTrayItems([])}
        />
      </div>
    </MotionConfig>
  );
}
