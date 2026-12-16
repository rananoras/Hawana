import { FormEvent, useState } from 'react';
import { Check, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { GOOGLE_MAPS_URL, IMAGES } from '../data/restaurantData';
import { PageRoute } from './Header';
import { ImageFrameReveal, RevealUp } from './MotionElements';
import { ResilientImage } from './ResilientImage';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Dining Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [ticketRef, setTicketRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setTicketRef(`HWN-MSG-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="min-h-screen bg-[#050605] pt-24 pb-20 text-white">
      <div className="border-b border-white/10 bg-[#0B0E0A] py-16 text-center">
        <RevealUp className="mx-auto max-w-4xl px-6">
          <p className="text-xs font-light uppercase tracking-[0.26em] text-[#93A464]">
            Hospitality &amp; Guest Relations
          </p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-normal text-white">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base font-light leading-relaxed text-white/75">
            Connect with our Riyadh hospitality concierge for table inquiries, private suites, or catering requests.
          </p>
        </RevealUp>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <ImageFrameReveal className="group aspect-[4/3] overflow-hidden border border-white/10 bg-[#0B0E0A]">
              <ResilientImage
                src={IMAGES.kunafaLounge}
                alt="Hawana Lounge Riyadh"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                fallbackTitle="Hawana Riyadh"
              />
            </ImageFrameReveal>

            <RevealUp delay={0.12} className="border border-white/10 bg-[#0B0E0A] p-8 text-white">
              <p className="text-xs font-light uppercase tracking-[0.2em] text-[#93A464]">
                Direct Contact
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal">
                Hawana Sanctuary · Riyadh
              </h2>

              <div className="mt-6 space-y-4 text-sm font-light text-white/80">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#93A464]" />
                  <span>Hawana Luxury Dining &amp; Lounge, Riyadh, Saudi Arabia</span>
                </div>
                <div className="flex items-center gap-3 tabular-nums">
                  <Clock className="h-4 w-4 shrink-0 text-[#93A464]" />
                  <span>Daily · 9:00 AM – 11:30 PM</span>
                </div>
                <div className="flex items-center gap-3 tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-[#93A464]" />
                  <span>+966 50 842 1900</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#93A464]" />
                  <span>concierge@hawana-dining.com</span>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6D7B47] py-3 text-xs font-light uppercase tracking-[0.16em] text-white hover:bg-[#7F8F54] transition-colors"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('reservations')}
                  className="w-full rounded-full border border-white/25 py-3 text-xs font-light uppercase tracking-[0.16em] text-white hover:border-white transition-colors"
                >
                  Book a Table
                </button>
              </div>
            </RevealUp>
          </div>

          <RevealUp delay={0.1} className="border border-white/10 bg-[#0B0E0A] p-6 sm:p-10 lg:col-span-7">
            {!ticketRef ? (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="font-display text-3xl font-normal text-white">
                  Send a Message
                </h2>
                <p className="mt-2 text-sm font-light text-white/70">
                  Our guest relations desk will respond promptly to your message.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cnt-name"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Full Name
                    </label>
                    <input
                      id="cnt-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cnt-phone"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="cnt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white tabular-nums focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cnt-email"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Email Address
                    </label>
                    <input
                      id="cnt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white focus:border-[#6D7B47] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cnt-subject"
                      className="block text-xs uppercase tracking-wider text-white/65"
                    >
                      Subject
                    </label>
                    <select
                      id="cnt-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full border border-white/15 bg-[#050605] px-3.5 py-2.5 text-sm text-white focus:border-[#6D7B47] focus:outline-none"
                    >
                      <option value="General Dining Inquiry">General Dining Inquiry</option>
                      <option value="Private Lounge Suites">Private Lounge Suites</option>
                      <option value="Catering & Events">Catering &amp; Events</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="cnt-message"
                    className="block text-xs uppercase tracking-wider text-white/65"
                  >
                    Message
                  </label>
                  <textarea
                    id="cnt-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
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
                  Send Message
                </button>
              </form>
            ) : (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#6D7B47] text-[#93A464]">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-4xl font-normal text-white">
                  Message Sent
                </h2>
                <p className="mt-2 text-sm font-light text-white/75">
                  Thank you, {name}. Our hospitality concierge will get back to you shortly.
                </p>
                <p className="mt-4 font-mono text-sm font-medium text-[#93A464] tabular-nums">
                  {ticketRef}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTicketRef(null);
                    setMessage('');
                  }}
                  className="mt-7 rounded-full border border-white/30 px-6 py-2.5 text-xs uppercase tracking-wider text-white"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </RevealUp>
        </div>
      </div>
    </div>
  );
}
