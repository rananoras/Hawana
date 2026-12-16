import { FormEvent, useState } from 'react';
import { Check, ExternalLink, MapPin } from 'lucide-react';
import { GOOGLE_MAPS_URL, IMAGES } from '../data/restaurantData';
import { PageRoute } from './Header';
import { ImageFrameReveal, RevealUp } from './MotionElements';
import { ResilientImage } from './ResilientImage';

interface ReservationsPageProps {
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

export function ReservationsPage({ onNavigate }: ReservationsPageProps) {
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('2026-12-20');
  const [time, setTime] = useState('8:00 PM');
  const [area, setArea] = useState(SEATING_AREAS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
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
    <div className="min-h-screen bg-[#050605] pt-24 pb-20 text-white">
      <div className="border-b border-white/10 bg-[#0B0E0A] py-16 text-center">
        <RevealUp className="mx-auto max-w-4xl px-6">
          <p className="text-xs font-light uppercase tracking-[0.26em] text-[#93A464]">
            Riyadh · Saudi Arabia
          </p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-normal text-white">
            Reserve a Table
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base font-light leading-relaxed text-white/75">
            Join us for breakfast, lunch, dinner, or evening lounge service. Advance reservations are recommended for weekend dining.
          </p>
        </RevealUp>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <RevealUp className="border border-white/10 bg-[#0B0E0A] p-6 sm:p-10 lg:col-span-7">
            {!confirmationRef ? (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="font-display text-3xl font-normal text-white">
                  Table Details
                </h2>

                <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/65">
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
                              ? 'border-[#6D7B47] bg-[#6D7B47] text-white font-medium'
                              : 'border-white/15 bg-[#050605] text-white/80 hover:border-white/40'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-2 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white tabular-nums focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-xs uppercase tracking-wider text-white/65">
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
                            ? 'border-[#6D7B47] bg-[#6D7B47] text-white font-medium'
                            : 'border-white/15 bg-[#050605] text-white/80 hover:border-white/40'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-xs uppercase tracking-wider text-white/65">
                    Seating Preference
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {SEATING_AREAS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setArea(opt)}
                        className={`border px-3 py-2.5 text-xs transition-colors ${
                          area === opt
                            ? 'border-[#6D7B47] bg-[#6D7B47] text-white font-medium'
                            : 'border-white/15 bg-[#050605] text-white/75 hover:text-white'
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
                      htmlFor="res-name"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white tabular-nums focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="res-email"
                    className="block text-xs uppercase tracking-wider text-white/65"
                  >
                    Email Address
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white focus:border-[#6D7B47] focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="res-notes"
                    className="block text-xs uppercase tracking-wider text-white/65"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white focus:border-[#6D7B47] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="mt-4 text-xs text-[#F2C97D]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-7 w-full rounded-full bg-[#6D7B47] py-3.5 text-xs font-light tracking-[0.18em] text-white hover:bg-[#7F8F54] transition-colors"
                >
                  Confirm Reservation
                </button>
              </form>
            ) : (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#6D7B47] text-[#93A464]">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-4xl font-normal text-white">
                  Reservation Confirmed
                </h2>
                <p className="mt-2 text-sm font-light text-white/75">
                  We look forward to welcoming you at Hawana.
                </p>

                <div className="mx-auto mt-8 max-w-md border border-white/15 bg-[#050605] p-6 text-left text-sm">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs uppercase tracking-wider text-white/55">
                      Reference
                    </span>
                    <span className="font-mono text-sm font-medium text-[#93A464] tabular-nums">
                      {confirmationRef}
                    </span>
                  </div>
                  <div className="mt-3 space-y-1.5 text-xs text-white/75">
                    <p className="font-medium text-white">{name}</p>
                    <p className="tabular-nums">
                      {date} · {time} · {guests} Guests
                    </p>
                    <p>{area}</p>
                    {notes && <p className="italic">{notes}</p>}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setConfirmationRef(null)}
                    className="rounded-full border border-white/30 px-5 py-2.5 text-xs uppercase tracking-wider text-white"
                  >
                    Modify Reservation
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="rounded-full bg-[#6D7B47] px-6 py-2.5 text-xs uppercase tracking-wider text-white"
                  >
                    Browse Food Menu
                  </button>
                </div>
              </div>
            )}
          </RevealUp>

          <div className="space-y-6 lg:col-span-5">
            <ImageFrameReveal className="group aspect-[4/3] overflow-hidden border border-white/10 bg-[#0B0E0A]">
              <ResilientImage
                src={IMAGES.heroTable}
                alt="Hawana Restaurant Dining Room Riyadh"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                fallbackTitle="Hawana Riyadh"
              />
            </ImageFrameReveal>

            <RevealUp delay={0.14} className="border border-white/10 bg-[#0B0E0A] p-8 text-white">
              <p className="text-xs font-light uppercase tracking-[0.2em] text-[#93A464]">
                Location &amp; Hours
              </p>
              <h3 className="mt-2 font-display text-3xl font-normal">
                Hawana Riyadh
              </h3>
              <div className="mt-5 space-y-2 text-sm font-light text-white/75">
                <p className="tabular-nums">Daily Service · 9:00 AM – 11:30 PM</p>
                <p className="tabular-nums">Concierge · +966 50 842 1900</p>
                <p>concierge@hawana-dining.com</p>
              </div>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6D7B47] py-3 text-xs font-light uppercase tracking-[0.16em] text-white hover:bg-[#7F8F54] transition-colors"
              >
                <MapPin className="h-4 w-4" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </RevealUp>
          </div>
        </div>
      </div>
    </div>
  );
}
