import { CheckCircle2, Globe, Mail, MapPin, Phone, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { diseases } from '../data/diseases';
import { buildMailtoUrl, siteConfig } from '../data/siteConfig';

export function ContactPage() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !mobile.trim() || !email.trim() || !message.trim()) return;

    const mailto = buildMailtoUrl(
      `${topic} — HolisticIndi Contact`,
      `Name: ${name.trim()}\nMobile Number: ${mobile.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <div className="bg-sage py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
            Get in Touch
          </span>
          <h1 className="mt-2 font-display text-4xl font-semibold text-pine sm:text-5xl">
            Contact HolisticIndi
          </h1>
          <p className="mt-3 text-base text-[#55524D]">
            Have questions about Kidney Disease, Liver Disorders, Diabetes, PCOD, Arthritis, or other conditions? Reach out anytime.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="flex items-start gap-4 rounded-2xl border border-pine/10 bg-white p-6 shadow-sm">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-pine">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold text-pine">Clinic Address</h2>
              <p className="mt-1 text-sm font-medium text-herbal">{siteConfig.address}</p>
              <p className="mt-1 text-xs text-[#615D57]">
                In-clinic visits &amp; consultations available.
              </p>
            </div>
          </div>

          <a
            href={siteConfig.phoneHref}
            className="flex items-start gap-4 rounded-2xl border border-pine/10 bg-white p-6 shadow-sm transition hover:border-pine/30"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-pine">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold text-pine">On-Call Consultation</h2>
              <p className="mt-1 text-sm font-semibold text-herbal">{siteConfig.phone}</p>
              <p className="mt-1 text-xs text-[#615D57]">
                Call directly for quick guidance and appointment booking.
              </p>
            </div>
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-start gap-4 rounded-2xl border border-pine/10 bg-white p-6 shadow-sm transition hover:border-pine/30"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-pine">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold text-pine">Email Us</h2>
              <p className="mt-1 text-sm font-medium text-herbal">{siteConfig.email}</p>
              <p className="mt-1 text-xs text-[#615D57]">
                Typical response within 1 business day.
              </p>
            </div>
          </a>

          <Link
            to="/book"
            className="flex items-start gap-4 rounded-2xl border border-pine/10 bg-white p-6 shadow-sm transition hover:border-pine/30"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-pine">
              <Globe className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold text-pine">
                Online Consultations
              </h2>
              <p className="mt-1 text-sm font-medium text-herbal">
                {siteConfig.consultationNote}
              </p>
              <p className="mt-1 text-xs text-[#615D57]">
                Click here to schedule your free 15-minute discovery call.
              </p>
            </div>
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-3xl border border-pine/10 bg-white p-6 shadow-sm sm:p-10"
        >
          <h2 className="font-display text-2xl font-semibold text-pine">
            Send a Message
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="mt-1.5 w-full rounded-xl border border-pine/20 px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-mobile" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
                Mobile Number *
              </label>
              <input
                id="contact-mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91 98765 43210"
                className="mt-1.5 w-full rounded-xl border border-pine/20 px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-pine/20 px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-topic" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
              Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-pine/20 bg-white px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
            >
              <option>General Inquiry</option>
              {diseases.map((disease) => (
                <option key={disease.slug} value={disease.name}>
                  {disease.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
              Message *
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help you?"
              className="mt-1.5 w-full rounded-xl border border-pine/20 px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-herbal px-7 py-3 text-sm font-semibold text-white transition hover:bg-herbal-hover"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Open Email to Send</span>
          </button>

          {sent && (
            <p className="inline-flex items-center gap-2 text-sm text-herbal">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Email draft opened to {siteConfig.email}.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
