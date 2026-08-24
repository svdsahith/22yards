import { PageHero } from '@/components/PageHero';
import { PartnerForm } from '@/components/PartnerForm';
import { useSEO } from '@/hooks/useSEO';
import { landownerModels } from '@/data/extendedContent';
import { contactInfo } from '@/data/content';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Evaluate',
    description:
      'We assess your land or property — its location, demand drivers, accessibility, and hospitality potential — to determine whether it can become a destination-led asset.',
  },
  {
    number: '02',
    title: 'Structure',
    description:
      'Together we choose the right partnership model — joint venture, lease, revenue share, or another structure — that aligns your goals with the project.',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'We assemble capital, partners, brands, and design talent, then manage development to institutional quality standards — bringing the hospitality vision to life.',
  },
];

export default function Landowners() {
  useSEO({
    title: 'Bring Us a Destination | Landowners & Property Partners | 22Yards',
    description:
      '22Yards evaluates land or existing properties for hospitality development through joint ventures, leases, revenue-share, and brand partnerships. Submit your property for evaluation.',
    path: '/partner-with-us/landowners',
    image:
      'https://images.pexels.com/photos/34961113/pexels-photo-34961113.jpeg?auto=compress&cs=tinysrgb&w=1600',
  });

  return (
    <div className="bg-sand-50">
      <PageHero
        badge="Partner With Us"
        title="Bring Us a Destination"
        subtitle="22Yards evaluates land and existing properties for hospitality development. If your property has destination potential, we bring the vision, capital, brands, and development expertise to make it real."
        image="https://images.pexels.com/photos/34961113/pexels-photo-34961113.jpeg?auto=compress&cs=tinysrgb&w=1600"
        ctaLabel="Submit Your Property"
        ctaHref="#enquiry-form"
      />

      {/* Partnership Models */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="reveal-fade text-sm font-medium uppercase tracking-wide-ish text-forest-700">
              Partnership Models
            </p>
            <h2 className="reveal-text mt-3 font-display text-3xl font-medium leading-tight text-ink-900 sm:text-4xl lg:text-5xl text-balance">
              Ways we can work together
            </h2>
            <p className="reveal-fade mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">
              Every property and landowner is different. We offer a range of
              partnership structures so you can choose the model that fits your
              goals, your land, and your appetite for involvement.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {landownerModels.map((model) => (
              <div
                key={model.title}
                className="reveal group rounded-2xl border border-ink-100 bg-white p-7 shadow-sm transition-all duration-300 hover:border-forest-200 hover:shadow-lg hover:shadow-forest-900/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 transition-colors duration-300 group-hover:bg-forest-100">
                  <CheckCircle2 className="h-6 w-6 text-forest-600" strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 font-display text-xl font-medium text-ink-900">
                  {model.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  {model.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="reveal-fade text-sm font-medium uppercase tracking-wide-ish text-forest-700">
              How It Works
            </p>
            <h2 className="reveal-text mt-3 font-display text-3xl font-medium leading-tight text-ink-900 sm:text-4xl lg:text-5xl text-balance">
              From your property to a hospitality asset
            </h2>
            <p className="reveal-fade mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">
              Three steps take your property from raw potential to a developed,
              branded, operating hospitality asset.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3" data-stagger>
            {steps.map((step) => (
              <div
                key={step.number}
                className="reveal relative rounded-2xl border border-ink-100 bg-sand-50 p-8 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest-700 text-sand-50">
                  <span className="font-display text-2xl font-medium">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium text-ink-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry-form" className="scroll-mt-24 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="reveal-fade text-sm font-medium uppercase tracking-wide-ish text-forest-700">
              Property Submission
            </p>
            <h2 className="reveal-text mt-3 font-display text-3xl font-medium leading-tight text-ink-900 sm:text-4xl lg:text-5xl text-balance">
              Submit Your Property
            </h2>
            <p className="reveal-fade mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">
              Share your property details and our team will evaluate its
              hospitality potential.
            </p>
          </div>

          <PartnerForm
            leadType="LANDOWNER"
            title="Submit Your Property"
            subtitle="Share your property details and our team will evaluate its hospitality potential."
            ctaLabel="Submit Property Details"
            fields={[
              { label: 'Name', name: 'name', type: 'text', required: true, placeholder: 'Your full name', half: true },
              { label: 'Contact Number', name: 'phone', type: 'tel', required: true, placeholder: '+91 ...', half: true },
              { label: 'Email', name: 'email', type: 'email', required: true, placeholder: 'you@example.com', half: true },
              { label: 'Property Location', name: 'property_location', type: 'text', required: true, placeholder: 'City, State', half: true },
              { label: 'Land / Built-up Area', name: 'area', type: 'text', placeholder: 'e.g. 5 acres / 20,000 sq.ft', half: true },
              {
                label: 'Current Property Status',
                name: 'property_status',
                type: 'select',
                options: ['Raw Land', 'Agricultural', 'Built Property', 'Mixed Use'],
                half: true,
              },
              {
                label: 'Ownership Status',
                name: 'ownership_status',
                type: 'select',
                options: ['Owned', 'Leased', 'Joint Ownership'],
              },
              { label: 'Nearby Demand Drivers', name: 'demand_drivers', type: 'text', placeholder: 'e.g. temple, beach, business district, airport', half: true },
              {
                label: 'Preferred Partnership Model',
                name: 'partnership_model',
                type: 'select',
                options: landownerModels.map((m) => m.title),
                half: true,
              },
              { label: 'Message', name: 'message', type: 'textarea', placeholder: 'Tell us about your property and your goals...' },
              { label: 'Upload Photos / Documents', name: 'files', type: 'file' },
            ]}
          />
        </div>
      </section>

      {/* Contact Info */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="reveal-fade text-sm font-medium uppercase tracking-wide-ish text-forest-700">
              Get In Touch
            </p>
            <h2 className="reveal-text mt-3 font-display text-3xl font-medium leading-tight text-ink-900 sm:text-4xl lg:text-5xl text-balance">
              Talk to our team
            </h2>
            <p className="reveal-fade mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">
              Prefer to speak directly? Reach out and our landowner partnerships
              team will respond.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3" data-stagger>
            <div className="reveal group rounded-2xl border border-ink-100 bg-sand-50 p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-forest-900/5">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-50 transition-colors duration-300 group-hover:bg-forest-100">
                <Phone className="h-6 w-6 text-forest-600" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 font-display text-lg font-medium text-ink-900">
                Call Us
              </h3>
              <a
                href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                className="mt-2 block text-sm text-ink-600 transition-colors hover:text-forest-700"
              >
                {contactInfo.phone}
              </a>
            </div>

            <div className="reveal group rounded-2xl border border-ink-100 bg-sand-50 p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-forest-900/5">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-50 transition-colors duration-300 group-hover:bg-forest-100">
                <Mail className="h-6 w-6 text-forest-600" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 font-display text-lg font-medium text-ink-900">
                Email Us
              </h3>
              <a
                href={`mailto:${contactInfo.email}`}
                className="mt-2 block break-words text-sm text-ink-600 transition-colors hover:text-forest-700"
              >
                {contactInfo.email}
              </a>
            </div>

            <div className="reveal group rounded-2xl border border-ink-100 bg-sand-50 p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-forest-900/5">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-50 transition-colors duration-300 group-hover:bg-forest-100">
                <MapPin className="h-6 w-6 text-forest-600" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 font-display text-lg font-medium text-ink-900">
                Visit Us
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {contactInfo.office}
              </p>
            </div>
          </div>

          <div className="reveal-fade mt-10 text-center">
            <a
              href="#enquiry-form"
              className="btn-premium group inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-7 py-3.5 text-sm font-medium text-sand-50 transition-all hover:bg-forest-800"
            >
              Submit Your Property
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
