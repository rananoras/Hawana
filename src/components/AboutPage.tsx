import { ExternalLink, MapPin } from 'lucide-react';
import { GOOGLE_MAPS_URL, IMAGES } from '../data/restaurantData';
import { PageRoute } from './Header';
import {
  ArchitecturalLine,
  ImageFrameReveal,
  RevealUp,
} from './MotionElements';
import { ResilientImage } from './ResilientImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-[#050605] pt-24 text-white">
      <section className="bg-[#0B0E0A] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealUp className="lg:col-span-6">
              <p className="text-xs font-light uppercase tracking-[0.26em] text-[#93A464]">
                About Us
              </p>
              <h1
                className="mt-4 font-display text-5xl sm:text-6xl font-normal leading-[1.08] text-white"
                style={{ textWrap: 'balance' }}
              >
                A Masterclass In Culinary Elegance
              </h1>
              <p className="mt-6 text-base font-light leading-relaxed text-white/80">
                Hawana brings the authentic, vibrant flavors of Turkey and Lebanon to the modern dining stage. We blend exceptional international gastronomy with a luxurious, welcoming lounge atmosphere, creating an elevated dining experience where every guest is treated like royalty.
              </p>
            </RevealUp>

            <ImageFrameReveal className="group aspect-[4/3] overflow-hidden border border-white/10 bg-[#050605] lg:col-span-6">
              <ResilientImage
                src={IMAGES.conservatory}
                alt="Hawana Restaurant Conservatory"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                fallbackTitle="Hawana"
              />
            </ImageFrameReveal>
          </div>
        </div>
      </section>

      <ArchitecturalLine />

      <section className="bg-[#050605] py-20 lg:py-28">
        <RevealUp className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <p className="text-xs font-light uppercase tracking-[0.26em] text-[#93A464]">
            Philosophy
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-white">
            The Hawana Standard
          </h2>
          <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-white/75">
            <p>
              Rooted in the storied culinary traditions of the East, Hawana offers an elevated journey of refined gastronomy.
            </p>
            <p>
              Our dedication to culinary artistry is evident in every element, from the sourcing of rare, authentic spices to the flawless presentation of each plate.
            </p>
            <p className="text-white">
              By seamlessly blending time-honored heritage with contemporary luxury, our vision is to deliver an unmatched dining experience.
            </p>
          </div>
        </RevealUp>
      </section>

      <ArchitecturalLine />

      <section className="bg-[#0D110C] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <RevealUp className="border-t border-white/15 pt-8">
              <p className="text-xs font-light uppercase tracking-[0.24em] text-[#93A464]">
                The Kitchen
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-normal text-white">
                Global Expertise on Every Plate
              </h2>
              <p className="mt-5 text-sm sm:text-base font-light leading-relaxed text-white/75">
                Led by an accomplished roster of international chefs, Hawana’s kitchen is built on world-class standards. Merging global culinary distinction with the unmistakable soul of Turkish and Lebanese dining, our chefs craft every plate with precision, poise, and quiet passion.
              </p>
            </RevealUp>

            <RevealUp delay={0.12} className="border-t border-white/15 pt-8">
              <p className="text-xs font-light uppercase tracking-[0.24em] text-[#93A464]">
                Sanctuary in Riyadh
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-normal text-white">
                Our Hawana Experience
              </h2>
              <p className="mt-5 text-sm sm:text-base font-light leading-relaxed text-white/75">
                Inspired by the storied culinary traditions of Turkey, Lebanon, and the world, Hawana is where timeless taste meets understated luxury. From thoughtfully sourced ingredients to masterful execution, we create a sanctuary of refined warmth, bringing elevated dining and lounge culture to Saudi Arabia.
              </p>
            </RevealUp>
          </div>

          <RevealUp delay={0.18} className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#93A464] hover:text-white transition-colors"
            >
              <MapPin className="h-4 w-4" />
              <span>Visit Hawana Riyadh on Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="rounded-full bg-[#6D7B47] px-7 py-3 text-xs font-light tracking-[0.16em] text-white hover:bg-[#7F8F54] transition-colors"
            >
              Reserve a Table
            </button>
          </RevealUp>
        </div>
      </section>
    </div>
  );
}
