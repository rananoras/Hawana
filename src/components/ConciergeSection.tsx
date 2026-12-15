import { FormEvent, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DINING_SPACES,
  Language,
  SIGNATURE_ESSENCES,
  SignatureEssence,
  UI_COPY,
} from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface ConciergeSectionProps {
  lang: Language;
  onBookPairing: (note: string) => void;
}

export function ConciergeSection({ lang, onBookPairing }: ConciergeSectionProps) {
  const [query, setQuery] = useState('');
  const [recommendation, setRecommendation] = useState<{
    essence: SignatureEssence;
    spaceTitle: string;
    note: string;
  } | null>(null);

  const t = UI_COPY[lang].concierge;

  const analyzeMood = (text: string) => {
    const normalized = text.toLowerCase();
    let essence = SIGNATURE_ESSENCES[0];
    let spaceIndex = 0;

    if (
      normalized.includes('كمأة') ||
      normalized.includes('غاب') ||
      normalized.includes('مخملي') ||
      normalized.includes('truffle') ||
      normalized.includes('forest') ||
      normalized.includes('earth')
    ) {
      essence = SIGNATURE_ESSENCES[1];
      spaceIndex = 0;
    } else if (
      normalized.includes('زعفران') ||
      normalized.includes('عسل') ||
      normalized.includes('ذهبي') ||
      normalized.includes('حلو') ||
      normalized.includes('saffron') ||
      normalized.includes('sweet') ||
      normalized.includes('honey')
    ) {
      essence = SIGNATURE_ESSENCES[2];
      spaceIndex = 2;
    } else {
      essence = SIGNATURE_ESSENCES[0];
      spaceIndex = 1;
    }

    setRecommendation({
      essence,
      spaceTitle: DINING_SPACES[spaceIndex].title[lang],
      note: text,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    analyzeMood(query.trim());
  };

  const handleQuickPrompt = (promptText: string) => {
    setQuery(promptText);
    analyzeMood(promptText);
  };

  return (
    <section
      id="concierge"
      className="relative border-t border-white/10 bg-[#070907] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-10 text-center">
        <p className="text-xs tracking-[0.2em] text-[#C99E4C]">{t.kicker}</p>
        <h2
          className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4EFE6]"
          style={{ textWrap: 'balance' }}
        >
          {t.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#9D998E]">
          {t.subtitle}
        </p>

        {/* Ask Hawana Input Form */}
        <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-2xl">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.placeholder}
              className="flex-1 border border-white/15 bg-[#0C100C] px-5 py-4 text-sm text-[#F4EFE6] placeholder:text-[#9D998E]/60 focus:border-[#C99E4C] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#C99E4C] px-7 py-4 text-sm font-medium text-[#070907] hover:bg-[#E2C27D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.submit}</span>
              {lang === 'ar' ? (
                <ArrowLeft className="h-4 w-4" />
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
            </button>
          </div>
        </form>

        {/* Subtle Quick Prompt Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {t.quickPrompts.map((promptText) => (
            <button
              key={promptText}
              type="button"
              onClick={() => handleQuickPrompt(promptText)}
              className="border border-white/10 bg-[#0C100C] px-4 py-2 text-xs text-[#9D998E] hover:border-[#C99E4C]/60 hover:text-[#E2C27D] transition-colors"
            >
              {promptText}
            </button>
          ))}
        </div>

        {/* Dynamic Recommendation Result */}
        <AnimatePresence mode="wait">
          {recommendation && (
            <motion.div
              key={recommendation.essence.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-12 grid max-w-4xl grid-cols-1 items-center gap-8 border border-[#C99E4C]/30 bg-[#0C100C] p-6 sm:p-8 text-start md:grid-cols-12"
            >
              <div className="aspect-[4/3] overflow-hidden md:col-span-5">
                <ResilientImage
                  src={recommendation.essence.image}
                  alt={recommendation.essence.title[lang]}
                  className="h-full w-full object-cover"
                  fallbackTitle={recommendation.essence.title[lang]}
                />
              </div>

              <div className="md:col-span-7">
                <p className="text-xs tracking-[0.16em] text-[#C99E4C]">
                  {t.resultLabel}
                </p>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#F4EFE6]">
                  {recommendation.essence.title[lang]}
                </h3>
                <p className="mt-2 font-display text-lg italic text-[#E2C27D]">
                  “{recommendation.essence.evocation[lang]}”
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#9D998E]">
                  {recommendation.essence.description[lang]}
                </p>

                <div className="mt-4 space-y-1 border-t border-white/10 pt-4 text-xs text-[#9D998E]">
                  <p>
                    <span className="text-[#E2C27D]">{recommendation.essence.pairing[lang]}</span>
                    {' · '}
                    <span>{recommendation.spaceTitle}</span>
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onBookPairing(
                        `${recommendation.essence.title[lang]} — ${recommendation.spaceTitle}`
                      )
                    }
                    className="bg-[#C99E4C] px-6 py-3 text-xs font-medium text-[#070907] hover:bg-[#E2C27D] transition-colors"
                  >
                    {t.bookResult}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRecommendation(null);
                      setQuery('');
                    }}
                    className="inline-flex items-center gap-1.5 border border-white/15 px-4 py-3 text-xs text-[#9D998E] hover:text-[#F4EFE6]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
