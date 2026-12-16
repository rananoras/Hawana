import { motion } from 'motion/react';
import { IMAGES, OFFICIAL_LOGO_PATH } from '../data/restaurantData';
import { PageRoute } from './Header';
import { HeroSection } from './HeroSection';
import {
  ImageFrameReveal,
  ParallaxColumn,
  RevealUp,
} from './MotionElements';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

const EXPERIENCE_CARDS = [
  {
    number: '01',
    title: 'Dining Sanctuary',
    image: IMAGES.conservatory,
    route: 'reservations' as PageRoute,
  },
  {
    number: '02',
    title: 'The Hawana Standard',
    image: IMAGES.heroTable,
    route: 'about' as PageRoute,
  },
  {
    number: '03',
    title: 'Culinary Distinction',
    image: IMAGES.charcoalGrills,
    route: 'menu' as PageRoute,
  },
  {
    number: '04',
    title: 'Private Catering',
    image: IMAGES.cateringBanquet,
    route: 'catering' as PageRoute,
  },
];

const COLLAGE_COLUMNS = [
  {
    offset: [-26, 26] as [number, number],
    extraTop: '',
    photos: [
      {
        src: IMAGES.mezzeFeast,
        alt: 'Hawana Levantine & Anatolian cold mezze',
        aspect: 'aspect-[4/5]',
      },
      {
        src: '/src/assets/images/dish_wild_fig_ember_1797313864740.jpg',
        alt: 'Roasted culinary dish with wild fig',
        aspect: 'aspect-square',
      },
      {
        src: IMAGES.heroTable,
        alt: 'Hawana marble table and sage velvet dining room',
        aspect: 'aspect-[4/5]',
      },
    ],
  },
  {
    offset: [42, -42] as [number, number],
    extraTop: 'md:mt-16',
    photos: [
      {
        src: IMAGES.charcoalGrills,
        alt: 'Turkish & Lebanese charcoal grilled platter',
        aspect: 'aspect-square',
      },
      {
        src: '/src/assets/images/dish_smoked_truffle_1797313865323.jpg',
        alt: 'Smoked black truffle culinary creation',
        aspect: 'aspect-[4/5]',
      },
      {
        src: '/src/assets/images/cocktail_elixir_bar_1797313868631.jpg',
        alt: 'Zero-proof botanical lounge elixir',
        aspect: 'aspect-square',
      },
    ],
  },
  {
    offset: [-22, 22] as [number, number],
    extraTop: '',
    photos: [
      {
        src: IMAGES.kunafaLounge,
        alt: 'Pistachio kunafa with cardamom coffee and saffron elixir',
        aspect: 'aspect-[4/5]',
      },
      {
        src: '/src/assets/images/dish_saffron_nectar_1797313865110.jpg',
        alt: 'Saffron poached pear dessert dome',
        aspect: 'aspect-square',
      },
      {
        src: IMAGES.conservatory,
        alt: 'Hawana evening conservatory hall',
        aspect: 'aspect-[4/5]',
      },
    ],
  },
];

function RotatingMedallion({ className = '' }: { className?: string }) {
  return (
    <motion.img
      src={OFFICIAL_LOGO_PATH}
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      animate={{ rotate: [38, 44, 38] }}
      transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none select-none object-contain opacity-[0.22] ${className}`}
    />
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="overflow-x-hidden bg-[#000000] text-white">
      {/* 1. Full-Viewport Hero matching Villa Fayrouz Screenshot 1 */}
      <HeroSection />

      {/* 2. Centered About Narrative Section (Matches comp-m6fiagy6) */}
      <section
        id="about-story"
        className="relative overflow-hidden bg-[#000000] py-28 lg:py-40 text-center"
      >
        <RotatingMedallion className="absolute -left-24 top-1/2 h-72 w-72 sm:h-96 sm:w-96 -translate-y-1/2" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-10">
          <RevealUp yOffset={54}>
            <p className="font-display text-2xl sm:text-3xl italic font-normal text-[#92B079]">
              A Masterclass In Culinary Elegance
            </p>
            <h2
              className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-white"
              style={{ textWrap: 'balance' }}
            >
              Turkish, Lebanese, And Worldwide Luxury
            </h2>
          </RevealUp>

          <RevealUp delay={0.14} yOffset={54}>
            <p className="mt-7 text-base sm:text-lg font-light leading-relaxed text-white/85">
              Hawana brings the authentic, vibrant flavors of Turkey and Lebanon to the modern dining stage. We blend exceptional international gastronomy with a luxurious, welcoming lounge atmosphere, creating an elevated dining experience where every guest is treated like royalty.
            </p>
          </RevealUp>

          <RevealUp delay={0.24} yOffset={36} className="mt-10">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="rounded-full border border-[#668336] bg-transparent px-9 py-3 text-xs font-light uppercase tracking-[0.22em] text-white hover:bg-[#668336] transition-all duration-300"
            >
              About Us
            </button>
          </RevealUp>
        </div>
      </section>

      {/* 3. Frosted Top Box + 01–04 Staggered Pillars Showcase (Matches comp-m6fiappq & comp-ma5xrjty) */}
      <section className="relative bg-[#000000] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
          <RevealUp
            yOffset={48}
            className="mx-auto max-w-sm rounded-t-[20px] bg-white/[0.04] backdrop-blur-xl px-8 py-6 text-center"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-wide text-white">
              The Hawana Standard
            </h2>
          </RevealUp>

          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {EXPERIENCE_CARDS.map((card, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <ParallaxColumn
                  key={card.number}
                  offsetRange={isRight ? [34, -34] : [-14, 14]}
                >
                  <RevealUp delay={idx * 0.1} yOffset={60}>
                    <button
                      type="button"
                      onClick={() => onNavigate(card.route)}
                      className="group relative block w-full overflow-hidden rounded-bl-[40px] bg-white/[0.04] backdrop-blur-xl p-5 sm:p-7 text-left transition-colors duration-300 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#668336]"
                    >
                      <div className="flex items-baseline justify-between pb-4">
                        <span className="font-display text-4xl sm:text-5xl font-normal text-white tabular-nums">
                          {card.number}
                        </span>
                        <span className="font-sans text-xs font-light uppercase tracking-[0.22em] text-white/75 group-hover:text-white transition-colors">
                          {card.title}
                        </span>
                      </div>

                      <div className="aspect-[4/3] overflow-hidden rounded-[26px] border border-white/10 bg-[#0A0C0A]">
                        <ResilientImage
                          src={card.image}
                          alt={card.title}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                          fallbackTitle={card.title}
                        />
                      </div>
                    </button>
                  </RevealUp>
                </ParallaxColumn>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Centered "Our Signature Plates" Section with Emblem Behind (Matches comp-m6fib3sz) */}
      <section className="relative overflow-hidden bg-[#000000] py-28 lg:py-36 text-center">
        <RotatingMedallion className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 opacity-[0.18]" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-10">
          <RevealUp yOffset={50}>
            <h2
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[0.08em] text-white"
              style={{ textWrap: 'balance' }}
            >
              Our Signature Plates
            </h2>
            <p className="mt-4 font-display text-2xl italic font-normal text-[#92B079]">
              We Serve The Finest Secrets Of Global Cooking
            </p>
          </RevealUp>

          <RevealUp delay={0.14} yOffset={50}>
            <p className="mt-6 text-base font-light leading-relaxed text-white/80">
              Hawana curates an exclusive menu bridging the rich traditions of Turkish and Lebanese kitchens with global sophistication—where precision meets passion and timeless Eastern heritage meets contemporary luxury.
            </p>
          </RevealUp>

          <RevealUp delay={0.22} yOffset={36} className="mt-10">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="rounded-full border border-white/40 bg-transparent px-9 py-3 text-xs font-light uppercase tracking-[0.22em] text-white hover:border-[#668336] hover:bg-[#668336] transition-all duration-300"
            >
              Our Menu
            </button>
          </RevealUp>
        </div>
      </section>

      {/* 5. Pure 9-Tile Staggered Parallax Dish Collage — Zero Text Overlays (Matches comp-m6fibbi0) */}
      <section className="bg-[#000000] pb-28 lg:pb-36">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
            {COLLAGE_COLUMNS.map((col, colIdx) => (
              <ParallaxColumn
                key={colIdx}
                offsetRange={col.offset}
                className={col.extraTop}
              >
                <div className="space-y-3 sm:space-y-6 lg:space-y-8">
                  {col.photos.map((photo, itemIdx) => (
                    <ImageFrameReveal
                      key={photo.src}
                      delay={colIdx * 0.08 + itemIdx * 0.1}
                    >
                      <button
                        type="button"
                        onClick={() => onNavigate('menu')}
                        aria-label={photo.alt}
                        className="group block w-full overflow-hidden rounded-[6px] bg-[#0A0C0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#668336]"
                      >
                        <div className={`${photo.aspect} w-full overflow-hidden`}>
                          <ResilientImage
                            src={photo.src}
                            alt={photo.alt}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                            fallbackTitle="Hawana Dish"
                          />
                        </div>
                      </button>
                    </ImageFrameReveal>
                  ))}
                </div>
              </ParallaxColumn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Global Expertise & Our Hawana Experience Flanked by Left/Right Emblems (Matches comp-m6fibm5q) */}
      <section className="relative overflow-hidden bg-[#000000] py-28 lg:py-40 text-center">
        <RotatingMedallion className="absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 hidden sm:block" />
        <RotatingMedallion className="absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 hidden sm:block" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-10">
          <RevealUp yOffset={54}>
            <h2
              className="font-display text-4xl sm:text-5xl font-normal text-white"
              style={{ textWrap: 'balance' }}
            >
              Global Expertise on Every Plate
            </h2>
          </RevealUp>

          <RevealUp delay={0.14} yOffset={54}>
            <p className="mt-7 text-base font-light leading-relaxed text-white/85">
              Led by an accomplished roster of international chefs, Hawana’s kitchen is built on world-class standards. Merging global culinary distinction with the unmistakable soul of Turkish and Lebanese dining, our chefs craft every plate with precision, poise, and quiet passion.
            </p>
            <p className="mt-5 text-base font-light leading-relaxed text-white/75">
              Inspired by the storied culinary traditions of Turkey, Lebanon, and the world, Hawana is where timeless taste meets understated luxury—creating a sanctuary of refined warmth in Saudi Arabia.
            </p>
          </RevealUp>
        </div>
      </section>
    </div>
  );
}
