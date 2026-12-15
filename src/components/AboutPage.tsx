import { ExternalLink, MapPin } from 'lucide-react';
import { GOOGLE_MAPS_URL, IMAGES, SITE_COPY } from '../data/restaurantData';
import { GoldenDivider } from './GoldenDivider';
import { PageRoute } from './Header';
import { ResilientImage } from './ResilientImage';
import { RevealUp } from './RevealUp';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="relative z-10 min-h-screen bg-[#060706] pt-24 text-[#E6CA7D]">
      {/* Opening Story */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <RevealUp>
              <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
                {SITE_COPY.aboutUs.kicker}
              </p>
            </RevealUp>
            <RevealUp delay={0.08}>
              <h1
                className="mt-4 font-display text-5xl sm:text-6xl font-normal leading-[1.08] text-[#F5E4AE]"
                style={{ textWrap: 'balance' }}
              >
                {SITE_COPY.aboutUs.heading}
              </h1>
            </RevealUp>
            <RevealUp delay={0.16}>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#EBDAA7]">
                {SITE_COPY.aboutUs.body}
              </p>
            </RevealUp>
          </div>

          <div className="aspect-[4/3] overflow-hidden border border-[#DFBE7B]/35 bg-[#0C0D0B] lg:col-span-6">
            <ResilientImage
              src={IMAGES.hero}
              alt="Hawana Restaurant Riyadh"
              className="h-full w-full object-cover"
              fallbackTitle="Hawana"
            />
          </div>
        </div>
      </section>

      <GoldenDivider surface="black" />

      {/* The Hawana Standard */}
      <section className="bg-[#0C0D0B] py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <RevealUp>
            <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
              {SITE_COPY.standard.kicker}
            </p>
          </RevealUp>
          <RevealUp delay={0.08}>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#F5E4AE]">
              {SITE_COPY.standard.heading}
            </h2>
          </RevealUp>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#EBDAA7]">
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
      </section>

      <GoldenDivider surface="charcoal" />

      {/* Global Expertise & Experience in Saudi Arabia */}
      <section className="bg-[#060706] py-20 lg:py-28 text-[#E6CA7D]">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <RevealUp>
                <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
                  {SITE_COPY.globalExpertise.kicker}
                </p>
                <h2 className="mt-3 font-display text-4xl font-normal text-[#F5E4AE]">
                  {SITE_COPY.globalExpertise.heading}
                </h2>
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#EBDAA7]">
                  {SITE_COPY.globalExpertise.body}
                </p>
              </RevealUp>
            </div>

            <div>
              <RevealUp delay={0.1}>
                <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
                  {SITE_COPY.experience.kicker}
                </p>
                <h2 className="mt-3 font-display text-4xl font-normal text-[#F5E4AE]">
                  {SITE_COPY.experience.heading}
                </h2>
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#EBDAA7]">
                  {SITE_COPY.experience.p1}
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#EBDAA7]">
                  {SITE_COPY.experience.p2}
                </p>
              </RevealUp>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-[#DFBE7B]/20 pt-8">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#DFBE7B] hover:text-[#F5E4AE]"
            >
              <MapPin className="h-4 w-4" />
              <span>Visit Hawana Riyadh on Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="bg-[#DFBE7B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#060706] hover:bg-[#F5E4AE] transition-colors"
            >
              Reserve a Table
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
