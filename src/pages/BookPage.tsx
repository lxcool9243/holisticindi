import { Calendar, CheckCircle2, Clock, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PhysicianBadge } from '../components/PhysicianBadge';
import { diseases } from '../data/diseases';
import { siteConfig, buildMailtoUrl } from '../data/siteConfig';

const timeSlots = [
  '09:00 AM',
  '10:30 AM',
  '01:00 PM',
  '03:30 PM',
  '05:30 PM',
  '07:00 PM',
];

const timezones = [
  'EST (Eastern Time)',
  'CST (Central Time)',
  'PST (Pacific Time)',
  'IST (India Standard Time)',
  'GMT / UTC',
];

const todayIso = new Date().toISOString().split('T')[0];

const conditionOptions = [
  ...diseases.map((d) => ({ slug: d.slug, title: d.name, category: d.category })),
  { slug: 'general-consultation', title: 'Other / General Consultation', category: 'Ayurvedic Guidance' },
];

export function BookPage() {
  const [searchParams] = useSearchParams();
  const initialCondition = searchParams.get('condition') ?? conditionOptions[0].slug;

  const [selectedSlug, setSelectedSlug] = useState(
    conditionOptions.some((c) => c.slug === initialCondition)
      ? initialCondition
      : conditionOptions[0].slug
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(timeSlots[0]);
  const [timezone, setTimezone] = useState(timezones[0]);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [goals, setGoals] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedCondition =
    conditionOptions.find((c) => c.slug === selectedSlug) ?? conditionOptions[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !mobile.trim() || !email.trim() || !preferredDate) return;

    const subject = `Free Consultation Request — ${selectedCondition.title}`;
    const body = [
      `Hello HolisticIndi Team,`,
      ``,
      `I would like to schedule a free 15-minute discovery consultation.`,
      ``,
      `Health Condition: ${selectedCondition.title}`,
      `Preferred Date: ${preferredDate}`,
      `Preferred Time: ${selectedSlot} (${timezone})`,
      `Name: ${name.trim()}`,
      `Mobile Number: ${mobile.trim()}`,
      `Email: ${email.trim()}`,
      `Health Goals / Notes: ${goals.trim() || 'Not specified'}`,
    ].join('\n');

    window.location.href = buildMailtoUrl(subject, body);
    setSubmitted(true);
  };

  return (
    <div className="bg-sage py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1 text-xs font-semibold text-pine">
            <Sparkles className="h-3.5 w-3.5 text-herbal" aria-hidden="true" />
            15-Minute Discovery Call • Free
          </span>
          <h1 className="mt-3 font-display text-3xl font-semibold text-pine sm:text-4xl">
            Schedule Your FREE Consultation
          </h1>
          <p className="mt-2 text-sm text-[#55524D] sm:text-base">
            Choose your condition, preferred date &amp; time, and send your request directly to{' '}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold text-pine underline hover:text-herbal">
              {siteConfig.email}
            </a>{' '}
            or call{' '}
            <a href={siteConfig.phoneHref} className="inline-flex items-center gap-1 font-semibold text-pine underline hover:text-herbal">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {siteConfig.phone}
            </a>
            .
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-8 rounded-3xl border border-pine/10 bg-white p-6 shadow-sm sm:p-10"
        >
          <div className="flex items-center gap-3.5 rounded-2xl border border-pine/10 bg-sage/60 p-4">
            <PhysicianBadge size="sm" />
            <div className="text-xs leading-relaxed text-[#4B4843] sm:text-sm">
              <span className="font-semibold text-pine">
                {siteConfig.leadPhysician.name}
              </span>{' '}
              — {siteConfig.leadPhysician.title} ({siteConfig.leadPhysician.experience})
            </div>
          </div>

          {/* Step 1: Condition */}
          <div>
            <h2 className="font-display text-lg font-semibold text-pine">
              1. Select Health Condition
            </h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {conditionOptions.map((item) => {
                const active = selectedSlug === item.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setSelectedSlug(item.slug)}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-pine bg-mint/70 ring-2 ring-pine/20'
                        : 'border-pine/15 hover:border-pine/40'
                    }`}
                  >
                    <span className="block text-sm font-semibold text-pine">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#615D57]">
                      {item.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Date & Time */}
          <div>
            <h2 className="font-display text-lg font-semibold text-pine">
              2. Pick Preferred Date &amp; Time
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="consult-date" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
                  Preferred Date *
                </label>
                <div className="relative mt-1.5">
                  <Calendar className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-pine/60" aria-hidden="true" />
                  <input
                    id="consult-date"
                    type="date"
                    min={todayIso}
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-pine/20 py-2.5 pr-3 pl-9 text-sm focus:border-pine focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="consult-tz" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
                  Timezone
                </label>
                <select
                  id="consult-tz"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-pine/20 bg-white px-3 py-2.5 text-sm focus:border-pine focus:outline-none"
                >
                  {timezones.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#55524D]">
                <Clock className="h-3.5 w-3.5 text-herbal" aria-hidden="true" />
                Time Slot
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-lg border py-2 text-xs font-semibold transition ${
                      selectedSlot === slot
                        ? 'border-pine bg-pine text-white'
                        : 'border-pine/20 text-[#3A3835] hover:border-pine/50'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 3: Your Details */}
          <div>
            <h2 className="font-display text-lg font-semibold text-pine">
              3. Your Details
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="consult-name" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
                  Full Name *
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-pine/20 px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="consult-mobile" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
                  Mobile Number *
                </label>
                <input
                  id="consult-mobile"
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
                <label htmlFor="consult-email" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
                  Email Address *
                </label>
                <input
                  id="consult-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-pine/20 px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="consult-goals" className="block text-xs font-semibold uppercase tracking-wider text-[#55524D]">
                Health Goals or Questions (Optional)
              </label>
              <textarea
                id="consult-goals"
                rows={3}
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="Tell us briefly what you'd like support with..."
                className="mt-1.5 w-full rounded-xl border border-pine/20 px-3.5 py-2.5 text-sm focus:border-pine focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-herbal px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-herbal-hover"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send Consultation Request via Email</span>
          </button>

          {submitted && (
            <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-herbal" aria-hidden="true" />
              <div>
                <p className="font-semibold">Email draft prepared!</p>
                <p className="mt-0.5 text-xs text-emerald-800">
                  Your default email app was opened with your consultation request for{' '}
                  <strong>{selectedCondition.title}</strong> on <strong>{preferredDate}</strong> at{' '}
                  <strong>{selectedSlot}</strong>. Send the email to confirm with {siteConfig.email}.
                </p>
              </div>
            </div>
          )}

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#55524D]">
            <MapPin className="h-3.5 w-3.5 text-herbal" aria-hidden="true" />
            <span>Online Voice Consultations &amp; In-Clinic at {siteConfig.address}</span>
          </p>
        </form>
      </div>
    </div>
  );
}
