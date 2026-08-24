import { useSEO } from '@/hooks/useSEO';
import { PageHero } from '@/components/PageHero';
import { PartnerForm } from '@/components/PartnerForm';
import { hotelBrandModels } from '@/data/extendedContent';
import { Building2, Info, ShieldCheck } from 'lucide-react';

const HERO_IMAGE =
  'https://images.pexels.com/photos/14011664/pexels-photo-14011664.jpeg?auto=compress&cs=tinysrgb&w=1600';

export default function HotelBrands() {
  useSEO({
    title: 'Hotel Brands & Operators | 22Yards',
    description:
      '22Yards develops brand-ready hospitality assets and works with hotel brands, operators, and hospitality specialists across India. Explore partnership models including management agreements, franchise, lease, and revenue share.',
    path: '/partner-with-us/hotel-brands',
    image: HERO_IMAGE,
  });

  return (
    <div className="bg-ink-950">
      <PageHero
        badge="Partner With Our Portfolio"
        title="Hotel Brands & Operators"
        subtitle="22Yards develops brand-ready hospitality assets and works with hotel brands, operators, and hospitality specialists to bring destination-led properties to life."
        image={HERO_IMAGE}
        ctaLabel="Partner With Our Portfolio"
        ctaHref="#brand-form"
      />

      {/* Intro / value section */}
      <section className="bg-sand-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
            <div>
              <span className="reveal-text block text-sm font-medium uppercase tracking-wide-ish text-forest-700">
                Built for Brands
              </span>
              <h2 className="reveal-text mt-4 font-display text-3xl font-medium leading-[1.15] text-ink-900 sm:text-4xl lg:text-5xl text-balance">
                Hospitality assets developed to brand-ready standards.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-600 sm:text-lg">
                <p className="reveal-fade">
                  22Yards develops hospitality assets engineered for operational excellence and
                  brand compliance. From site selection and feasibility through construction and
                  pre-opening, we deliver properties that meet the technical, operational, and
                  experiential standards of leading hotel brands.
                </p>
                <p className="reveal-fade" style={{ transitionDelay: '0.1s' }}>
                  We work with hotel brands, operators, and hospitality specialists across multiple
                  engagement models &mdash; whether through management agreements, franchise,
                  lease, revenue share, or technical services. Each partnership is structured
                  around the specific destination, asset class, and brand requirement.
                </p>
              </div>

              <div className="reveal-scale mt-9 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-4 py-2 text-sm font-medium text-forest-800">
                  <ShieldCheck className="h-4 w-4" />
                  Brand-ready delivery
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-white px-4 py-2 text-sm font-medium text-ink-700">
                  <Building2 className="h-4 w-4" />
                  Multiple engagement models
                </span>
              </div>
            </div>

            <div className="reveal-right">
              <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-sm">
                <img
                  src="https://images.pexels.com/photos/26729563/pexels-photo-26729563.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Contemporary hotel corridor"
                  className="h-72 w-full object-cover sm:h-80 lg:h-96"
                />
                <div className="grid grid-cols-3 divide-x divide-ink-100 border-t border-ink-100">
                  <div className="px-4 py-6 text-center">
                    <div className="font-display text-2xl font-medium text-forest-800">7</div>
                    <div className="mt-1 text-xs uppercase tracking-wide-ish text-ink-500">
                      Engagement models
                    </div>
                  </div>
                  <div className="px-4 py-6 text-center">
                    <div className="font-display text-2xl font-medium text-forest-800">118</div>
                    <div className="mt-1 text-xs uppercase tracking-wide-ish text-ink-500">
                      Acres in development
                    </div>
                  </div>
                  <div className="px-4 py-6 text-center">
                    <div className="font-display text-2xl font-medium text-forest-800">50+</div>
                    <div className="mt-1 text-xs uppercase tracking-wide-ish text-ink-500">
                      Projects by founders
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership models grid */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="reveal-text block text-sm font-medium uppercase tracking-wide-ish text-forest-700">
              Partnership Models
            </span>
            <h2 className="reveal-text mt-4 font-display text-3xl font-medium leading-tight text-ink-900 sm:text-4xl lg:text-5xl text-balance">
              Ways to partner with 22Yards
            </h2>
            <p className="reveal-fade mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">
              Flexible engagement structures designed around your brand, your operating model, and
              the demands of each destination.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-stagger="120">
            {hotelBrandModels.map((model) => (
              <article
                key={model.title}
                className="reveal-fade group flex flex-col rounded-2xl border border-ink-100 bg-sand-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-forest-200 hover:bg-white hover:shadow-xl hover:shadow-forest-900/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-700 text-sand-50 transition-colors duration-300 group-hover:bg-forest-800">
                  <Building2 className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 font-display text-xl font-medium text-ink-900">
                  {model.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  {model.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Info note */}
      <section className="bg-sand-50 py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="reveal-left flex items-start gap-5 rounded-2xl border-l-4 border-forest-600 bg-white p-7 shadow-sm lg:p-8">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
              <Info className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-display text-lg font-medium text-ink-900">
                On brand partnerships
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600 sm:text-base">
                22Yards does not publicly confirm brand partnerships unless formally approved. For
                confirmed partnerships, please refer to our{' '}
                <a
                  href="/projects"
                  className="font-medium text-forest-700 underline decoration-forest-300 underline-offset-4 transition-colors hover:text-forest-800"
                >
                  Projects section
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="brand-form" className="bg-ink-950 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="reveal-text block text-sm font-medium uppercase tracking-wide-ish text-sand-300">
              Partner With Our Portfolio
            </span>
            <h2 className="reveal-text mt-4 font-display text-3xl font-medium text-sand-50 sm:text-4xl lg:text-5xl text-balance">
              Start a partnership conversation
            </h2>
            <p className="reveal-fade mt-5 text-base leading-relaxed text-sand-100/70 sm:text-lg">
              Tell us about your brand and how you would like to partner with 22Yards.
            </p>
          </div>

          <PartnerForm
            leadType="HOTEL_BRAND_OPERATOR"
            title="Partner With Our Portfolio"
            subtitle="Tell us about your brand and how you would like to partner with 22Yards."
            ctaLabel="Submit Partnership Enquiry"
            fields={[
              {
                label: 'Name',
                name: 'name',
                type: 'text',
                required: true,
                placeholder: 'Your full name',
                half: true,
              },
              {
                label: 'Company',
                name: 'company',
                type: 'text',
                required: true,
                placeholder: 'Your company or brand',
                half: true,
              },
              {
                label: 'Email',
                name: 'email',
                type: 'email',
                required: true,
                placeholder: 'you@company.com',
                half: true,
              },
              {
                label: 'Phone',
                name: 'phone',
                type: 'tel',
                required: true,
                placeholder: '+91 00000 00000',
                half: true,
              },
              {
                label: 'Organisation Type',
                name: 'organisation_type',
                type: 'select',
                required: true,
                options: [
                  'Hotel Brand',
                  'Hotel Operator',
                  'Franchise Company',
                  'Management Company',
                  'Independent Operator',
                ],
              },
              {
                label: 'Partnership Interest',
                name: 'partnership_interest',
                type: 'select',
                required: true,
                options: [
                  'Hotel Management Agreement',
                  'Franchise',
                  'Lease',
                  'Revenue Share',
                  'Technical Services',
                  'Pre-opening',
                  'Asset Repositioning',
                ],
              },
              {
                label: 'Project / Location Interest',
                name: 'project_location_interest',
                type: 'text',
                placeholder: 'Destination, region, or specific project',
              },
              {
                label: 'Message',
                name: 'message',
                type: 'textarea',
                placeholder: 'Tell us about your brand and how you would like to partner...',
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
