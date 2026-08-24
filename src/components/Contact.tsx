import { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, Building } from 'lucide-react';
import { contactInfo } from '@/data/content';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="bg-sand-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left — info */}
          <div>
            <div className="reveal-fade">
              <span className="section-kicker text-forest-700">Get in Touch</span>
            </div>
            <div className="mt-4 overflow-hidden">
              <h2 className="section-title reveal-text text-ink-900 text-balance">
                Let's build something together.
              </h2>
            </div>
            <p className="section-intro reveal-blur mt-4 text-ink-700" style={{ transitionDelay: '0.2s' }}>
              Whether you are a landowner, an investor, a hotel brand, or a strategic partner,
              we would love to hear from you. Tell us about your destination, your goals, or your
              interest in partnering with 22Yards.
            </p>

            <div className="mt-10 space-y-5">
              <a data-stagger="80" href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="flex items-center gap-4 text-ink-700 transition-colors hover:text-forest-700">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-50 text-forest-700">
                  <Phone className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wide-ish text-ink-400">Phone Number</div>
                  <div className="text-sm font-medium">{contactInfo.phone}</div>
                </div>
              </a>
              <a data-stagger="160" href={`mailto:${contactInfo.email}`} className="flex items-center gap-4 text-ink-700 transition-colors hover:text-forest-700">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-50 text-forest-700">
                  <Mail className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wide-ish text-ink-400">Email Address</div>
                  <div className="text-sm font-medium">{contactInfo.email}</div>
                </div>
              </a>
              <div data-stagger="320" className="flex items-center gap-4 text-ink-700">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-50 text-forest-700">
                  <Building className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wide-ish text-ink-400">Head Office</div>
                  <div className="text-sm font-medium">{contactInfo.office}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal-right rounded-3xl border border-ink-100 bg-white p-8 shadow-sm lg:p-10">
            <h3 className="font-display text-2xl font-medium text-ink-900">Partner With 22Yards.</h3>
            <p className="mt-2 text-sm text-ink-500">
              Tell us how you would like to participate  as a landowner, investor, hotel brand,
              or strategic partner.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle2 className="h-14 w-14 text-forest-600" strokeWidth={1.5} />
                <h3 className="mt-4 font-display text-2xl font-medium text-ink-900">
                  Thank you for reaching out.
                </h3>
                <p className="mt-2 text-sm text-ink-600">
                  Your enquiry has been noted. Our team will be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Phone" name="phone" type="tel" required />
                  <Field label="I am a..." name="role" placeholder="Landowner / Investor / Operator" />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    className="w-full rounded-xl border border-ink-200 bg-sand-50 px-4 py-3 text-sm text-ink-900 outline-none transition-all duration-200 placeholder:text-ink-400 focus:border-forest-500 focus:ring-2 focus:ring-forest-200"
                    placeholder="Tell us about your destination, goals, or partnership interest..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-premium group inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-700 px-7 py-3.5 text-sm font-medium text-sand-50 hover:bg-forest-800 sm:w-auto"
                >
                  Send Enquiry
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <p className="text-xs text-ink-400">
                  By submitting, you agree to be contacted by the 22Yards team regarding your
                  enquiry. All investments carry risk; please review documentation carefully.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink-700">
        {label}{required && <span className="text-clay-500"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink-200 bg-sand-50 px-4 py-3 text-sm text-ink-900 outline-none transition-all duration-200 placeholder:text-ink-400 focus:border-forest-500 focus:ring-2 focus:ring-forest-200"
      />
    </div>
  );
}
