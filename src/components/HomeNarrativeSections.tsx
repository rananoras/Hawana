import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, SIGNATURE_PLATES, SITE_COPY } from '../data/restaurantData';
import { GoldenDivider } from './GoldenDivider';
import { PageRoute } from './Header';
import { ResilientImage } from './ResilientImage';
import { RevealUp } from './RevealUp';

interface HomeNarrativeSectionsProps {
  onNavigate: (route: PageRoute, note?: string) => void;
}

export function HomeNarrativeSections({ onNavigate }: HomeNarrativeSectionsProps) {
  const [activePlateIndex, setActivePlateIndex] = useState(0);

  return (
    <>
      <GoldenDivider surface="black" />

      {/* 1. About Us — A Masterclass In Culinary Elegance */}
      <section
        id="about-us"
        className="relative z-10 bg-[#060706] py-24 lg:py-32 text-[#E6CA7D]"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <RevealUp>
                <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
                  {SITE_COPY.aboutUs.kicker}
                </p>
              </RevealUp>
              <RevealUp delay={0.08}>
                <h2
                  className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-[#F5E4AE]"
                  style={{ textWrap: 'balance' }}
                >
                  {SITE_COPY.aboutUs.heading}
                </h2>
              </RevealUp>
              <RevealUp delay={0.16}>
                <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#EBDAA7]">
                  {SITE_COPY.aboutUs.body}
                </p>
              </RevealUp>
              <RevealUp delay={0.24}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex items-center gap-2 border border-[#DFBE7B] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#E6CA7D] hover:bg-[#DFBE7B] hover:text-[#060706] transition-colors"
                  >
                    <span>Our Heritage</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </RevealUp>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden border border-[#DFBE7B]/35 bg-[#0C0D0B] lg:col-span-6">
              <ResilientImage
                src={IMAGES.wildFig}
                alt="Hawana culinary artistry"
                className="h-full w-full object-cover"
                fallbackTitle="Hawana Culinary Elegance"
              />
            </div>
          </div>
        </div>
      </section>

      <GoldenDivider surface="charcoal" />

      {/* 2. Culinary Distinction */}
      <section className="relative z-10 bg-[#0C0D0B] py-24 lg:py-32 text-[#E6CA7D]">
        <div className="mx-auto max-w-5xl px-6 lg:px-10 text-center">
          <RevealUp>
            <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
              {SITE_COPY.distinction.kicker}
            </p>
          </RevealUp>
          <RevealUp delay={0.08}>
            <h2
              className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] text-[#F5E4AE]"
              style={{ textWrap: 'balance' }}
            >
              {SITE_COPY.distinction.heading}
            </h2>
          </RevealUp>
          <RevealUp delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#EBDAA7]">
              {SITE_COPY.distinction.body}
            </p>
          </RevealUp>
          <RevealUp delay={0.24}>
            <p className="mt-7 font-display text-2xl sm:text-3xl italic text-[#DFBE7B]">
              {SITE_COPY.distinction.tagline}
            </p>
          </RevealUp>
        </div>
      </section>

      <GoldenDivider surface="black" />

      {/* 3. The Hawana Standard */}
      <section className="relative z-10 bg-[#060706] py-24 lg:py-32 text-[#E6CA7D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="relative aspect-[3/4] overflow-hidden border border-[#DFBE7B]/35 bg-[#0C0D0B] lg:col-span-5">
              <ResilientImage
                src={IMAGES.elixirBar}
                alt="Hawana culinary artistry and smoked elixirs"
                className="h-full w-full object-cover"
                fallbackTitle="The Hawana Standard"
              />
            </div>

            <div className="lg:col-span-7">
              <RevealUp>
                <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
                  {SITE_COPY.standard.kicker}
                </p>
              </RevealUp>
              <RevealUp delay={0.08}>
                <h2
                  className="mt-4 font-display text-4xl sm:text-5xl font-normal text-[#F5E4AE]"
                  style={{ textWrap: 'balance' }}
                >
                  {SITE_COPY.standard.heading}
                </h2>
              </RevealUp>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#EBDAA7]">
                <RevealUp delay={0.14}>
                  <p>{SITE_COPY.standard.p1}</p>
                </RevealUp>
                <RevealUp delay={0.2}>
                  <p>{SITE_COPY.standard.p2}</p>
                </RevealUp>
                <RevealUp delay={0.26}>
                  <p className="font-medium text-[#F5E4AE]">{SITE_COPY.standard.p3}</p>
                </RevealUp>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldenDivider surface="charcoal" />

      {/* 4. Hawana’s Signature Plates + Expanding Trio Accordion */}
      <section className="relative z-10 bg-[#0C0D0B] pt-24 pb-16 text-[#E6CA7D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <RevealUp>
              <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
                {SITE_COPY.signaturePlates.kicker}
              </p>
            </RevealUp>
            <RevealUp delay={0.08}>
              <h2
                className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#F5E4AE]"
                style={{ textWrap: 'balance' }}
              >
                {SITE_COPY.signaturePlates.heading}
              </h2>
            </RevealUp>
            <RevealUp delay={0.16}>
              <p className="mt-4 text-base leading-relaxed text-[#EBDAA7]">
                {SITE_COPY.signaturePlates.body}
              </p>
            </RevealUp>
          </div>
        </div>

        {/* 3-Panel Expanding Accordion in Dark Obsidian & Gold Surfaces */}
        <div className="mt-14 flex flex-col lg:flex-row lg:h-[600px] w-full overflow-hidden border-t border-b border-[#DFBE7B]/35">
          {SIGNATURE_PLATES.map((plate, idx) => {
            const isActive = idx === activePlateIndex;
            const palette =
              idx === 0
                ? { bg: 'bg-[#090908]', text: 'text-[#F5E4AE]', sub: 'text-[#DFBE7B]' }
                : idx === 1
                  ? { bg: 'bg-[#12110E]', text: 'text-[#F5E4AE]', sub: 'text-[#E2C67C]' }
                  : { bg: 'bg-[#17140F]', text: 'text-[#F5E4AE]', sub: 'text-[#DFBE7B]' };

            return (
              <div
                key={plate.id}
                onClick={() => !isActive && setActivePlateIndex(idx)}
                role={isActive ? undefined : 'button'}
                tabIndex={isActive ? undefined : 0}
                onKeyDown={(e) => {
                  if (!isActive && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setActivePlateIndex(idx);
                  }
                }}
                className={`relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#DFBE7B]/20 last:border-0 transition-[flex-grow,flex-basis] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  palette.bg
                } ${
                  isActive
                    ? 'flex-1 cursor-default'
                    : 'lg:flex-[0_0_150px] cursor-pointer hover:bg-[#191610]'
                }`}
              >
                {!isActive ? (
                  <div className="flex h-full flex-row items-center justify-between px-6 py-6 lg:flex-col lg:py-8">
                    <span className={`font-display text-xs tracking-[0.2em] ${palette.sub}`}>
                      {plate.romanIndex}
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-3xl whitespace-nowrap lg:-rotate-90 ${palette.text}`}
                    >
                      {plate.title}
                    </span>
                    <span className={`text-xs tabular-nums ${palette.sub}`}>
                      {plate.price}
                    </span>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={plate.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45 }}
                      className="grid h-full w-full grid-cols-1 lg:grid-cols-2"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-full">
                        <ResilientImage
                          src={plate.image}
                          alt={plate.title}
                          className="h-full w-full object-cover"
                          fallbackTitle={plate.title}
                        />
                      </div>

                      <div className="flex flex-col justify-center px-8 py-10 sm:px-12">
                        <span className={`font-display text-xs tracking-[0.2em] ${palette.sub}`}>
                          {plate.romanIndex} · {plate.origin}
                        </span>
                        <h3 className={`mt-3 font-display text-4xl font-normal ${palette.text}`}>
                          {plate.title}
                        </h3>
                        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#EBDAA7]">
                          {plate.description}
                        </p>
                        <p className={`mt-5 text-xs tracking-wide ${palette.sub}`}>
                          {plate.notes.join(' · ')}
                        </p>

                        <div className="mt-8 flex items-center justify-between border-t border-[#DFBE7B]/20 pt-5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('menu');
                            }}
                            className={`inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] ${palette.sub} hover:text-[#F5E4AE]`}
                          >
                            <span>View Full Menu</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                          <span className={`font-display text-xl tabular-nums ${palette.text}`}>
                            {plate.price} · {plate.calories}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <GoldenDivider surface="black" />

      {/* 5. Global Expertise on Every Plate */}
      <section className="relative z-10 bg-[#060706] py-24 lg:py-28 text-[#E6CA7D]">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <RevealUp>
            <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
              {SITE_COPY.globalExpertise.kicker}
            </p>
          </RevealUp>
          <RevealUp delay={0.08}>
            <h2
              className="mt-4 font-display text-4xl sm:text-5xl font-normal text-[#F5E4AE]"
              style={{ textWrap: 'balance' }}
            >
              {SITE_COPY.globalExpertise.heading}
            </h2>
          </RevealUp>
          <RevealUp delay={0.16}>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#EBDAA7]">
              {SITE_COPY.globalExpertise.body}
            </p>
          </RevealUp>
        </div>
      </section>

      <GoldenDivider surface="charcoal" />

      {/* 6. Our Hawana Experience — Closing Sanctuary Band */}
      <section className="relative z-10 bg-[#0C0D0B] py-24 lg:py-32 text-[#E6CA7D]">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <RevealUp>
            <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
              {SITE_COPY.experience.kicker}
            </p>
          </RevealUp>
          <RevealUp delay={0.08}>
            <h2
              className="mt-4 font-display text-4xl sm:text-5xl font-normal text-[#F5E4AE]"
              style={{ textWrap: 'balance' }}
            >
              {SITE_COPY.experience.heading}
            </h2>
          </RevealUp>
          <RevealUp delay={0.16}>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#EBDAA7]">
              {SITE_COPY.experience.p1}
            </p>
          </RevealUp>
          <RevealUp delay={0.22}>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#EBDAA7]">
              {SITE_COPY.experience.p2}
            </p>
          </RevealUp>
          <RevealUp delay={0.28}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('reservations')}
                className="bg-[#DFBE7B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#060706] hover:bg-[#F5E4AE] transition-colors"
              >
                Reserve a Table
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="border border-[#DFBE7B]/50 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#E6CA7D] hover:border-[#DFBE7B] hover:text-[#F5E4AE] transition-colors"
              >
                Explore the Menu
              </button>
            </div>
          </RevealUp>
        </div>
      </section>
    </>
  );
}
