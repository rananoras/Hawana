import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, UI_COPY } from '../data/restaurantData';

interface ReservationModalProps {
  isOpen: boolean;
  lang: Language;
  initialNote?: string;
  onClose: () => void;
}

const TIME_SLOTS = ['18:30', '19:30', '20:30', '21:30', '22:15'];

export function ReservationModal({
  isOpen,
  lang,
  initialNote = '',
  onClose,
}: ReservationModalProps) {
  const t = UI_COPY[lang].reservation;

  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('2026-12-18');
  const [time, setTime] = useState('20:30');
  const [room, setRoom] = useState(t.rooms[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState(initialNote);
  const [error, setError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  useEffect(() => {
    setRoom(t.rooms[0]);
  }, [lang, t.rooms]);

  useEffect(() => {
    if (initialNote) {
      setNotes(initialNote);
    }
  }, [initialNote]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || phone.trim().length < 6) {
      setError(
        lang === 'ar'
          ? 'يرجى إدخال الاسم الكامل، البريد الإلكتروني الصحيح، ورقم الهاتف.'
          : 'Please enter your name, a valid email address, and phone number.'
      );
      return;
    }
    setError('');
    const code = `HWN-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationRef(code);
  };

  const resetAndClose = () => {
    setConfirmationRef(null);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-[#050605]/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#0C100C] p-6 sm:p-10 text-[#F4EFE6]"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close"
              className="absolute top-5 end-5 flex h-9 w-9 items-center justify-center border border-white/10 text-[#9D998E] hover:border-[#C99E4C] hover:text-[#F4EFE6] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {!confirmationRef ? (
              <form onSubmit={handleSubmit} noValidate>
                <h2
                  id="reservation-title"
                  className="font-display text-3xl sm:text-4xl font-normal text-[#F4EFE6]"
                >
                  {t.title}
                </h2>
                <p className="mt-1.5 text-xs text-[#9D998E]">{t.subtitle}</p>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-[#9D998E]">{t.guests}</label>
                    <div className="mt-2 flex items-center gap-2">
                      {[1, 2, 3, 4, 6, 8].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setGuests(num)}
                          className={`flex-1 border py-2.5 text-xs tabular-nums transition-colors ${
                            guests === num
                              ? 'border-[#C99E4C] bg-[#C99E4C] text-[#070907] font-medium'
                              : 'border-white/15 bg-[#070907] text-[#F4EFE6] hover:border-white/35'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-date" className="block text-xs text-[#9D998E]">
                      {t.date}
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-2 w-full border border-white/15 bg-[#070907] px-3.5 py-2.5 text-sm text-[#F4EFE6] tabular-nums focus:border-[#C99E4C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-xs text-[#9D998E]">{t.time}</label>
                  <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`border py-2.5 text-xs tabular-nums transition-colors ${
                          time === slot
                            ? 'border-[#C99E4C] bg-[#C99E4C] text-[#070907] font-medium'
                            : 'border-white/15 bg-[#070907] text-[#F4EFE6] hover:border-white/35'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-xs text-[#9D998E]">{t.room}</label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {t.rooms.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRoom(r)}
                        className={`border px-3 py-2.5 text-xs transition-colors ${
                          room === r
                            ? 'border-[#C99E4C] bg-[#C99E4C]/15 text-[#E2C27D]'
                            : 'border-white/15 bg-[#070907] text-[#9D998E] hover:text-[#F4EFE6]'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-name" className="block text-xs text-[#9D998E]">
                      {t.name}
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#070907] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C99E4C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="res-phone" className="block text-xs text-[#9D998E]">
                      {t.phone}
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#070907] px-3.5 py-2.5 text-sm text-[#F4EFE6] tabular-nums focus:border-[#C99E4C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="res-email" className="block text-xs text-[#9D998E]">
                    {t.email}
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full border border-white/15 bg-[#070907] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C99E4C] focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="res-notes" className="block text-xs text-[#9D998E]">
                    {t.notes}
                  </label>
                  <textarea
                    id="res-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 w-full border border-white/15 bg-[#070907] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C99E4C] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="mt-4 text-xs text-amber-400" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-7 w-full bg-[#C99E4C] py-3.5 text-sm font-medium text-[#070907] hover:bg-[#E2C27D] transition-colors"
                >
                  {t.submit}
                </button>
              </form>
            ) : (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#C99E4C] text-[#C99E4C]">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-3xl font-normal text-[#F4EFE6]">
                  {t.confirmedTitle}
                </h3>
                <p className="mt-2 text-sm text-[#9D998E]">{t.confirmedMessage}</p>

                <div className="mt-8 border border-white/10 bg-[#070907] p-5 text-start text-sm">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs text-[#9D998E]">{t.confirmedCode}</span>
                    <span className="font-mono text-sm text-[#E2C27D] tabular-nums">
                      {confirmationRef}
                    </span>
                  </div>
                  <div className="mt-3 space-y-1.5 text-xs text-[#9D998E]">
                    <p className="text-[#F4EFE6]">{name}</p>
                    <p className="tabular-nums">
                      {date} · {time} · {guests} {t.guests}
                    </p>
                    <p>{room}</p>
                    {notes && <p className="italic text-[#E2C27D]/85">{notes}</p>}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setConfirmationRef(null)}
                    className="border border-white/20 px-5 py-2.5 text-xs text-[#F4EFE6] hover:border-[#C99E4C]"
                  >
                    {t.modify}
                  </button>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="bg-[#C99E4C] px-6 py-2.5 text-xs font-medium text-[#070907] hover:bg-[#E2C27D]"
                  >
                    {t.done}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
