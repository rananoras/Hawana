import { FormEvent, useState } from 'react';
import { Check, ExternalLink, MapPin } from 'lucide-react';
import { GOOGLE_MAPS_URL, IMAGES } from '../data/restaurantData';
import { GoldenDivider } from './GoldenDivider';
import { PageRoute } from './Header';
import { ResilientImage } from './ResilientImage';
import { RevealUp } from './RevealUp';

interface ReservationsPageProps {
  initialNote?: string;
  onNavigate: (route: PageRoute) => void;
}

const TIME_SLOTS = [
  '12:30 PM',
  '2:00 PM',
  '6:30 PM',
  '8:00 PM',
  '9:30 PM',
  '10:30 PM',
];

const SEATING_AREAS = [
  'Main Dining Conservatory',
  'Luxury Lounge Terrace',
  'Private Royal Suite',
];

export function ReservationsPage({
  initialNote = '',
  onNavigate,
}: ReservationsPageProps) {
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('2026-12-18');
  const [time, setTime] = useState('8:00 PM');
  const [area, setArea] = useState(SEATING_AREAS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState(initialNote);
  const [error, setError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || phone.trim().length < 7) {
      setError('Please enter your full name, a valid email address, and mobile number.');
      return;
    }
    setError('');
    setConfirmationRef(`HWN-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <div className="relative z-10 min-h-screen bg-[#060706] pt-28 pb-20 text-[#E6CA7D]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6">
        <div className="text-center max-w-2xl mx-auto">
          <RevealUp>
            <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
              Saudi Arabia · Riyadh Sanctuary
            </p>
          </RevealUp>
          <RevealUp delay={0.08}>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl font-normal text-[#F5E4AE]">
              Reserve a Table
            </h1>
          </RevealUp>
          <RevealUp delay={0.16}>
            <p className="mt-3 text-sm sm:text-base text-[#EBDAA7]">
              Join us for elevated Turkish, Lebanese, and worldwide gastronomy. Walk-ins welcome; reservations recommended for evening lounge seating.
            </p>
          </RevealUp>
        </div>

        <div className="my-12">
          <GoldenDivider surface="black" />
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Reservation Form Card */}
          <div className="border border-[#DFBE7B]/35 bg-[#0C0D0B] p-6 sm:p-10 lg:col-span-7">
            {!confirmationRef ? (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="font-display text-3xl font-normal text-[#F5E4AE]">
                  Table Details
                </h2>

                <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#DFBE7B]">
                      Party Size
                    </label>
                    <div className="mt-2 grid grid-cols-6 gap-1.5">
                      {[1, 2, 3, 4, 6, 8].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setGuests(num)}
                          className={`border py-2.5 text-xs tabular-nums transition-colors ${
                            guests === num
                              ? 'border-[#DFBE7B] bg-[#DFBE7B] text-[#060706] font-semibold'
                              : 'border-[#DFBE7B]/35 bg-[#060706] text-[#E6CA7D] hover:border-[#DFBE7B]'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="page-res-date"
                      className="block text-xs uppercase tracking-wider text-[#DFBE7B]"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="page-res-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-2 w-full border border-[#DFBE7B]/35 bg-[#060706] px-3.5 py-2.5 text-sm text-[#F5E4AE] tabular-nums focus:border-[#DFBE7B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-xs uppercase tracking-wider text-[#DFBE7B]">
                    Seating Time
                  </label>
                  <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`border py-2.5 text-xs tabular-nums transition-colors ${
                          time === slot
                            ? 'border-[#DFBE7B] bg-[#DFBE7B] text-[#060706] font-semibold'
                            : 'border-[#DFBE7B]/35 bg-[#060706] text-[#E6CA7D] hover:border-[#DFBE7B]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-xs uppercase tracking-wider text-[#DFBE7B]">
                    Dining Atmosphere
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {SEATING_AREAS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setArea(opt)}
                        className={`border px-3 py-2.5 text-xs transition-colors ${
                          area === opt
                            ? 'border-[#DFBE7B] bg-[#DFBE7B] text-[#060706] font-semibold'
                            : 'border-[#DFBE7B]/35 bg-[#060706] text-[#E6CA7D] hover:border-[#DFBE7B]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="page-res-name"
                      className="block text-xs uppercase tracking-wider text-[#DFBE7B]"
                    >
                      Full Name
                    </label>
                    <input
                      id="page-res-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-[#DFBE7B]/35 bg-[#060706] px-3.5 py-2.5 text-sm text-[#F5E4AE] focus:border-[#DFBE7B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="page-res-phone"
                      className="block text-xs uppercase tracking-wider text-[#DFBE7B]"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="page-res-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      className="mt-1.5 w-full border border-[#DFBE7B]/35 bg-[#060706] px-3.5 py-2.5 text-sm text-[#F5E4AE] placeholder:text-[#B69856] tabular-nums focus:border-[#DFBE7B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="page-res-email"
                    className="block text-xs uppercase tracking-wider text-[#DFBE7B]"
                  >
                    Email Address
                  </label>
                  <input
                    id="page-res-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full border border-[#DFBE7B]/35 bg-[#060706] px-3.5 py-2.5 text-sm text-[#F5E4AE] focus:border-[#DFBE7B] focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="page-res-notes"
                    className="block text-xs uppercase tracking-wider text-[#DFBE7B]"
                  >
                    Special Requests or Dietary Notes (Optional)
                  </label>
                  <textarea
                    id="page-res-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 w-full border border-[#DFBE7B]/35 bg-[#060706] px-3.5 py-2.5 text-sm text-[#F5E4AE] focus:border-[#DFBE7B] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="mt-4 text-xs font-medium text-[#F5E4AE]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-7 w-full bg-[#DFBE7B] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#060706] hover:bg-[#F5E4AE] transition-colors"
                >
                  Confirm Reservation
                </button>
              </form>
            ) : (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#DFBE7B] text-[#DFBE7B]">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-4xl font-normal text-[#F5E4AE]">
                  Reservation Confirmed
                </h2>
                <p className="mt-2 text-sm text-[#EBDAA7]">
                  We look forward to welcoming you at Hawana.
                </p>

                <div className="mx-auto mt-8 max-w-md border border-[#DFBE7B]/40 bg-[#060706] p-6 text-left text-sm">
                  <div className="flex items-center justify-between border-b border-[#DFBE7B]/15 pb-3">
                    <span className="text-xs uppercase tracking-wider text-[#B69856]">
                      Reference
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#DFBE7B] tabular-nums">
                      {confirmationRef}
                    </span>
                  </div>
                  <div className="mt-3 space-y-1.5 text-xs text-[#EBDAA7]">
                    <p className="font-medium text-[#F5E4AE]">{name}</p>
                    <p className="tabular-nums">
                      {date} · {time} · {guests} Guests
                    </p>
                    <p>{area}</p>
                    {notes && <p className="italic text-[#DFBE7B]">{notes}</p>}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setConfirmationRef(null)}
                    className="border border-[#DFBE7B]/50 px-5 py-2.5 text-xs uppercase tracking-wider text-[#E6CA7D]"
                  >
                    Modify Reservation
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="bg-[#DFBE7B] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#060706]"
                  >
                    Browse Menu
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Location & Hours Companion */}
          <div className="space-y-6 lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden border border-[#DFBE7B]/35 bg-[#0C0D0B]">
              <ResilientImage
                src={IMAGES.hero}
                alt="Hawana Restaurant Riyadh"
                className="h-full w-full object-cover"
                fallbackTitle="Hawana Riyadh"
              />
            </div>

            <div className="border border-[#DFBE7B]/35 bg-[#0C0D0B] p-8 text-[#E6CA7D]">
              <p className="text-xs uppercase tracking-[0.2em] text-[#DFBE7B]">
                Location &amp; Hours
              </p>
              <h3 className="mt-2 font-display text-3xl font-normal text-[#F5E4AE]">
                Hawana Sanctuary · Riyadh
              </h3>
              <div className="mt-5 space-y-2 text-sm text-[#EBDAA7]">
                <p className="tabular-nums">Daily Service · 9:00 AM – 11:30 PM</p>
                <p className="tabular-nums">Concierge · +966 50 842 1900</p>
                <p>concierge@hawana-dining.com</p>
              </div>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#DFBE7B] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#060706] hover:bg-[#F5E4AE] transition-colors"
              >
                <MapPin className="h-4 w-4" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
