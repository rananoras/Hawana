import { FormEvent, useState } from 'react';
import { ArrowLeft, Check, MapPin, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GOOGLE_MAPS_URL } from '../data/restaurantData';
import { HawanaCrest } from './HawanaCrest';
import { ResilientImage } from './ResilientImage';

interface InvitationPageProps {
  onNavigateHome: () => void;
}

const STANDALONE_INVITATION_BG =
  '/assets/aistudio/WhatsApp_Image_2026-11-22_at_5.54.28_PM_0d610f21.jpeg';

export function InvitationPage({ onNavigateHome }: InvitationPageProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [passCode, setPassCode] = useState<string | null>(null);
  const [activePopover, setActivePopover] = useState<'whatsapp' | 'location' | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || mobile.trim().length < 7) {
      setError('Please enter your name and a valid mobile number.');
      return;
    }
    setError('');
    setPassCode(`HWN-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#060706] px-5 py-16">
      <div className="absolute inset-0">
        <ResilientImage
          src={STANDALONE_INVITATION_BG}
          alt="Hawana architectural corridor with crimson bougainvillea"
          className="h-full w-full object-cover object-center"
          fallbackTitle="Hawana"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A0806]/55 via-[#090705]/70 to-[#060706]/90"
        />
      </div>

      {/* Top Back Link */}
      <div className="fixed top-0 inset-x-0 z-30 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 border border-[#DFBE7B]/40 bg-[#060706]/70 backdrop-blur-md px-4 py-2 text-xs text-[#E6CA7D] hover:border-[#DFBE7B] hover:text-[#F5E4AE] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Hawana</span>
        </button>
      </div>

      {/* Right Edge Floating Action Icons */}
      <div className="fixed right-4 sm:right-6 top-1/2 z-30 -translate-y-1/2 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() =>
            setActivePopover((prev) => (prev === 'whatsapp' ? null : 'whatsapp'))
          }
          aria-label="WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFBE7B]/50 bg-[#060706]/75 backdrop-blur-md text-[#E6CA7D] hover:bg-[#DFBE7B] hover:text-[#060706] transition-colors"
        >
          <MessageCircle className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() =>
            setActivePopover((prev) => (prev === 'location' ? null : 'location'))
          }
          aria-label="Location"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFBE7B]/50 bg-[#060706]/75 backdrop-blur-md text-[#E6CA7D] hover:bg-[#DFBE7B] hover:text-[#060706] transition-colors"
        >
          <MapPin className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence>
        {activePopover && (
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed right-20 top-1/2 z-40 -translate-y-1/2 w-64 border border-[#DFBE7B]/45 bg-[#060706]/95 backdrop-blur-lg p-5 text-left shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActivePopover(null)}
              aria-label="Close"
              className="absolute top-3 right-3 text-[#B69856] hover:text-[#F5E4AE]"
            >
              <X className="h-4 w-4" />
            </button>
            {activePopover === 'whatsapp' ? (
              <div>
                <p className="font-display text-xl text-[#F5E4AE]">
                  Hawana WhatsApp Concierge
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EBDAA7]">
                  Direct assistance for private invitations and lounge tables.
                </p>
                <p className="mt-2 font-mono text-xs text-[#DFBE7B] tabular-nums">
                  +966 50 842 1900
                </p>
                <a
                  href="https://wa.me/966508421900"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center bg-[#DFBE7B] py-2.5 text-xs font-semibold text-[#060706] hover:bg-[#F5E4AE]"
                >
                  Open WhatsApp Chat
                </a>
              </div>
            ) : (
              <div>
                <p className="font-display text-xl text-[#F5E4AE]">Hawana Location</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EBDAA7]">
                  Riyadh, Saudi Arabia · Open 9:00 AM – 11:30 PM
                </p>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center bg-[#DFBE7B] py-2.5 text-xs font-semibold text-[#060706] hover:bg-[#F5E4AE]"
                >
                  Open in Google Maps
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Centered Arched Invitation Stage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-md flex-col items-center rounded-t-[240px] border border-[#DFBE7B]/35 bg-[#060706]/65 backdrop-blur-md px-8 pt-12 pb-10 text-center"
      >
        <HawanaCrest />

        <AnimatePresence mode="wait">
          {!passCode ? (
            <motion.div
              key="invitation-form"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
              className="mt-5 w-full"
            >
              <h1 className="font-display text-3xl sm:text-4xl font-normal leading-tight text-[#F5E4AE]">
                <span className="block">New Look</span>
                <span className="block">&amp; Fabulous Experience</span>
              </h1>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5 text-left">
                <div>
                  <label
                    htmlFor="inv-name"
                    className="block px-4 text-xs font-medium tracking-[0.16em] text-[#E6CA7D]"
                  >
                    NAME
                  </label>
                  <input
                    id="inv-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-2 w-full rounded-full border border-[#DFBE7B]/45 bg-[#060706]/45 backdrop-blur-md px-6 py-3.5 text-sm text-[#F5E4AE] placeholder:text-[#B69856] focus:border-[#DFBE7B] focus:bg-[#060706]/65 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inv-mobile"
                    className="block px-4 text-xs font-medium tracking-[0.16em] text-[#E6CA7D]"
                  >
                    MOBILE
                  </label>
                  <input
                    id="inv-mobile"
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+966 5X XXX XXXX"
                    className="mt-2 w-full rounded-full border border-[#DFBE7B]/45 bg-[#060706]/45 backdrop-blur-md px-6 py-3.5 text-sm text-[#F5E4AE] tabular-nums placeholder:text-[#B69856] focus:border-[#DFBE7B] focus:bg-[#060706]/65 focus:outline-none transition-colors"
                  />
                </div>

                {error && (
                  <p className="px-4 text-xs text-[#F5E4AE]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-3 w-full rounded-full bg-[#DFBE7B] py-3.5 text-sm font-semibold tracking-[0.14em] text-[#060706] hover:bg-[#F5E4AE] transition-colors shadow-lg"
                >
                  SUBMIT
                </button>
              </form>

              <p className="mt-7 font-display text-2xl italic text-[#E6CA7D]">
                Honored to have you!
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="invitation-confirmed"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 w-full border border-[#DFBE7B]/40 bg-[#060706]/85 backdrop-blur-lg p-7 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#DFBE7B] text-[#DFBE7B]">
                <Check className="h-5 w-5" />
              </div>

              <h2 className="mt-4 font-display text-3xl text-[#F5E4AE]">
                Invitation Confirmed
              </h2>
              <p className="mt-1.5 text-xs text-[#EBDAA7]">
                We look forward to welcoming you at Hawana.
              </p>

              <div className="mt-6 border-t border-b border-[#DFBE7B]/20 py-4 text-xs">
                <p className="text-[#DFBE7B]">Invitation Pass</p>
                <p className="mt-1 font-mono text-lg text-[#F5E4AE] tabular-nums">
                  {passCode}
                </p>
                <p className="mt-2 text-[#EBDAA7]">
                  {name} · <span className="tabular-nums">{mobile}</span>
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="w-full rounded-full bg-[#DFBE7B] py-3 text-xs font-semibold text-[#060706] hover:bg-[#F5E4AE] transition-colors"
                >
                  Explore Hawana Experience
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPassCode(null);
                    setName('');
                    setMobile('');
                  }}
                  className="w-full rounded-full border border-[#DFBE7B]/40 py-2.5 text-xs text-[#E6CA7D] hover:border-[#DFBE7B]"
                >
                  Register Another Guest
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
