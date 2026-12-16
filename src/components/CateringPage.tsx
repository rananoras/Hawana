import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import { CATERING_PACKAGES, IMAGES } from '../data/restaurantData';
import { ImageFrameReveal, RevealUp } from './MotionElements';
import { ResilientImage } from './ResilientImage';

export function CateringPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('2026-12-24');
  const [guestCount, setGuestCount] = useState('40');
  const [pkg, setPkg] = useState(CATERING_PACKAGES[0].title);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [refCode, setRefCode] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || phone.trim().length < 7) {
      setError('Please enter your name, email address, and mobile number.');
      return;
    }
    setError('');
    setRefCode(`HWN-CAT-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="min-h-screen bg-[#050605] pt-24 pb-20 text-white">
      <div className="border-b border-white/10 bg-[#0B0E0A] py-16 text-center">
        <RevealUp className="mx-auto max-w-4xl px-6">
          <p className="text-xs font-light uppercase tracking-[0.26em] text-[#93A464]">
            Private Banquets &amp; Events
          </p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-normal text-white">
            Hawana Catering
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base font-light leading-relaxed text-white/75">
            From intimate private dinners to grand corporate receptions across Riyadh, our culinary and hospitality teams bring the full Hawana experience to your venue.
          </p>
        </RevealUp>
      </div>

      <section className="border-b border-white/10 bg-[#050605] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {CATERING_PACKAGES.map((item, idx) => (
              <RevealUp key={item.id} delay={idx * 0.1}>
                <div className="h-full border border-white/10 bg-[#0B0E0A] p-8 transition-colors duration-300 hover:border-[#6D7B47]/60">
                  <p className="text-xs font-light uppercase tracking-[0.18em] text-[#93A464]">
                    {item.subtitle}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-normal text-white">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm font-light leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>
              </RevealUp>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <ImageFrameReveal className="group aspect-[4/3] overflow-hidden border border-white/10 bg-[#0B0E0A] lg:col-span-5">
            <ResilientImage
              src={IMAGES.cateringBanquet}
              alt="Hawana catering display"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              fallbackTitle="Hawana Catering"
            />
          </ImageFrameReveal>

          <RevealUp delay={0.12} className="border border-white/10 bg-[#0B0E0A] p-6 sm:p-10 lg:col-span-7">
            {!refCode ? (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="font-display text-3xl font-normal text-white">
                  Request Catering Proposal
                </h2>
                <p className="mt-2 text-sm font-light text-white/70">
                  Share your event date and guest count for a tailored culinary proposal.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cat-name"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Full Name
                    </label>
                    <input
                      id="cat-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cat-phone"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="cat-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white tabular-nums focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="cat-email"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Email
                    </label>
                    <input
                      id="cat-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cat-date"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Event Date
                    </label>
                    <input
                      id="cat-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white tabular-nums focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cat-guests"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Estimated Guests
                    </label>
                    <input
                      id="cat-guests"
                      type="number"
                      min="10"
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white tabular-nums focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="cat-pkg"
                    className="block text-xs uppercase tracking-wider text-white/65"
                  >
                    Service Style
                  </label>
                  <select
                    id="cat-pkg"
                    value={pkg}
                    onChange={(e) => setPkg(e.target.value)}
                    className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white focus:border-[#6D7B47] focus:outline-none"
                  >
                    {CATERING_PACKAGES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="cat-notes"
                    className="block text-xs uppercase tracking-wider text-white/65"
                  >
                    Menu Preferences (Optional)
                  </label>
                  <textarea
                    id="cat-notes"
                    rows={3}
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
                  className="mt-6 w-full rounded-full bg-[#6D7B47] py-3.5 text-xs font-light tracking-[0.18em] text-white hover:bg-[#7F8F54] transition-colors"
                >
                  Submit Catering Inquiry
                </button>
              </form>
            ) : (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#6D7B47] text-[#93A464]">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-4xl font-normal text-white">
                  Catering Request Received
                </h2>
                <p className="mt-2 text-sm font-light text-white/75">
                  Thank you, {name}. Our events director will contact you regarding {eventDate} ({guestCount} guests).
                </p>
                <p className="mt-4 font-mono text-sm font-medium text-[#93A464] tabular-nums">
                  {refCode}
                </p>
                <button
                  type="button"
                  onClick={() => setRefCode(null)}
                  className="mt-7 rounded-full border border-white/30 px-6 py-2.5 text-xs uppercase tracking-wider text-white"
                >
                  Submit Another Request
                </button>
              </div>
            )}
          </RevealUp>
        </div>
      </section>
    </div>
  );
}
