import { FormEvent, useState } from 'react';
import { Check, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { GOOGLE_MAPS_URL, IMAGES } from '../data/restaurantData';
import { GoldenDivider } from './GoldenDivider';
import { PageRoute } from './Header';
import { ResilientImage } from './ResilientImage';
import { RevealUp } from './RevealUp';

interface ContactUsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ContactUsPage({ onNavigate }: ContactUsPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Private Dining & Lounge');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [ticketRef, setTicketRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError('Please enter your name, a valid email address, and your inquiry.');
      return;
    }
    setError('');
    setTicketRef(`HWN-INQ-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="relative z-10 min-h-screen bg-[#060706] pt-28 pb-20 text-[#E6CA7D]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <RevealUp>
            <p className="text-xs uppercase tracking-[0.22em] text-[#DFBE7B]">
              Concierge · Riyadh Sanctuary
            </p>
          </RevealUp>
          <RevealUp delay={0.08}>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl font-normal text-[#F5E4AE]">
              Contact Us
            </h1>
          </RevealUp>
          <RevealUp delay={0.16}>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#EBDAA7]">
              Reach our hospitality team for private dining suites, VIP events, bespoke catering, or general dining inquiries in Riyadh.
            </p>
          </RevealUp>
        </div>

        <div className="my-12">
          <GoldenDivider surface="black" />
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Contact Details & Google Maps Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden border border-[#DFBE7B]/35 bg-[#0C0D0B]">
              <ResilientImage
                src={IMAGES.elixirBar}
                alt="Hawana Restaurant Lounge Riyadh"
                className="h-full w-full object-cover"
                fallbackTitle="Hawana Riyadh"
              />
            </div>

            <div className="border border-[#DFBE7B]/35 bg-[#0C0D0B] p-8 text-[#E6CA7D]">
              <p className="text-xs uppercase tracking-[0.2em] text-[#DFBE7B]">
                Direct Channels
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal text-[#F5E4AE]">
                Hawana Riyadh
              </h2>

              <div className="mt-6 space-y-4 text-sm text-[#EBDAA7]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFBE7B]" />
                  <span>Hawana Luxury Dining &amp; Lounge, Riyadh, Saudi Arabia</span>
                </div>
                <div className="flex items-center gap-3 tabular-nums">
                  <Clock className="h-4 w-4 shrink-0 text-[#DFBE7B]" />
                  <span>Daily Service · 9:00 AM – 11:30 PM</span>
                </div>
                <div className="flex items-center gap-3 tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-[#DFBE7B]" />
                  <span>+966 50 842 1900</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#DFBE7B]" />
                  <span>concierge@hawana-dining.com</span>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#DFBE7B] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#060706] hover:bg-[#F5E4AE] transition-colors"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Open Location in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('reservations')}
                  className="w-full border border-[#DFBE7B]/45 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#E6CA7D] hover:border-[#DFBE7B] hover:text-[#F5E4AE] transition-colors"
                >
                  Book a Table Directly
                </button>
              </div>
            </div>
          </div>

          {/* Concierge Inquiry Form */}
          <div className="border border-[#DFBE7B]/35 bg-[#0C0D0B] p-6 sm:p-10 lg:col-span-7">
            {!ticketRef ? (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="font-display text-3xl font-normal text-[#F5E4AE]">
                  Send an Inquiry
                </h2>
                <p className="mt-2 text-sm text-[#EBDAA7]">
                  Our guest relations desk responds promptly to all requests.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-wider text-[#DFBE7B]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-[#DFBE7B]/35 bg-[#060706] px-3.5 py-2.5 text-sm text-[#F5E4AE] focus:border-[#DFBE7B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs uppercase tracking-wider text-[#DFBE7B]"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      className="mt-1.5 w-full border border-[#DFBE7B]/35 bg-[#060706] px-3.5 py-2.5 text-sm text-[#F5E4AE] placeholder:text-[#B69856] tabular-nums focus:border-[#DFBE7B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-wider text-[#DFBE7B]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full border border-[#DFBE7B]/35 bg-[#060706] px-3.5 py-2.5 text-sm text-[#F5E4AE] focus:border-[#DFBE7B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs uppercase tracking-wider text-[#DFBE7B]"
                    >
                      Subject
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full border border-[#DFBE7B]/35 bg-[#060706] px-3.5 py-2.5 text-sm text-[#F5E4AE] focus:border-[#DFBE7B] focus:outline-none"
                    >
                      <option value="Private Dining & Lounge">Private Dining &amp; Lounge</option>
                      <option value="Royal Catering">Royal Catering</option>
                      <option value="VIP Invitation">VIP Invitation</option>
                      <option value="General Hospitality">General Hospitality</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-wider text-[#DFBE7B]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred dates, guest count, or questions..."
                    className="mt-1.5 w-full border border-[#DFBE7B]/35 bg-[#060706] px-3.5 py-2.5 text-sm text-[#F5E4AE] placeholder:text-[#B69856] focus:border-[#DFBE7B] focus:outline-none"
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
                  Send Message
                </button>
              </form>
            ) : (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#DFBE7B] text-[#DFBE7B]">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-4xl font-normal text-[#F5E4AE]">
                  Inquiry Received
                </h2>
                <p className="mt-2 text-sm text-[#EBDAA7]">
                  Thank you, {name}. Our Riyadh concierge team will reply shortly.
                </p>
                <p className="mt-5 font-mono text-sm font-semibold text-[#DFBE7B] tabular-nums">
                  {ticketRef}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTicketRef(null);
                    setMessage('');
                  }}
                  className="mt-8 border border-[#DFBE7B]/60 px-6 py-2.5 text-xs uppercase tracking-wider text-[#E6CA7D] hover:border-[#DFBE7B]"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
