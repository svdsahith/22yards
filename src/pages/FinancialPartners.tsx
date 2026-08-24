import { Building2, Handshake, Sparkles, ArrowRight } from 'lucide-react';
import { useSEO } from '@/hooks/useSEO';
import { PageHero } from '@/components/PageHero';
import { PartnerForm } from '@/components/PartnerForm';
import { financialPartnerTypes, strategicPartnerTypes } from '@/data/extendedContent';

export default function FinancialPartners() {
  useSEO({
    title: 'Financial & Strategic Partners | 22Yards',
    description:
      '22Yards is building a repeatable hospitality development ecosystem through long-term partnerships with banks, NBFCs, private equity, architects, consultants, and specialists.',
    path: '/partner-with-us/financial-strategic-partners',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1600',
  });

  return (
    <div>
      <PageHero
        badge="Strategic Ecosystem"
        title="Financial & Strategic Partners"
        subtitle="22Yards is building a repeatable hospitality development ecosystem through long-term partnerships with financial institutions, consultants, and specialists across the hospitality value chain."
        image="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1600"
        ctaLabel="Speak With Our Team"
        ctaHref="#partner-form"
      />

      {/* Intro */}
      <section className="bg-sand-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className="reveal-fade">
              <span className="text-sm font-medium tracking-wide-ish uppercase text-forest-700">
                A Platform Built on Partnerships
              </span>
            </div>
            <div className="mt-4 overflow-hidden">
              <h2 className="reveal-text font-display text-4xl font-medium leading-tight text-ink-900 sm:text-5xl text-balance">
                We grow through relationships with institutions, consultants, and specialists.
              </h2>
            </div>
            <p className="reveal-blur mt-4 text-base leading-relaxed text-ink-700" style={{ transitionDelay: '0.2s' }}>
              22Yards establishes repeatable partnerships across multiple projects — bringing
              together the capital, expertise, and operational capabilities required to build
              hospitality assets of institutional quality. Whether you represent a financial
              institution or a specialist consultancy, there are multiple ways to collaborate.
            </p>
          </div>
        </div>
      </section>

      {/* Financial Partners */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="reveal max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wide-ish text-clay-700">Financial Partners</span>
            <h2 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">
              Capital partnerships for hospitality growth
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {financialPartnerTypes.map((partner, i) => (
              <div
                key={partner.title}
                data-stagger={(i * 120).toString()}
                className="rounded-2xl border border-ink-100 bg-sand-50 p-7 transition-all duration-300 hover:border-forest-200 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                  <Building2 className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-display text-xl font-medium text-ink-900">{partner.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Partners */}
      <section className="bg-sand-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="reveal max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wide-ish text-clay-700">Strategic Partners</span>
            <h2 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">
              Expertise that shapes every project
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {strategicPartnerTypes.map((partner, i) => (
              <div
                key={partner.title}
                data-stagger={(i * 120).toString()}
                className="rounded-2xl border border-ink-100 bg-white p-7 transition-all duration-300 hover:border-forest-200 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-clay-50 text-clay-700">
                  <Sparkles className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-display text-xl font-medium text-ink-900">{partner.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{partner.description}</p>
              </div>
            ))}
          </div>

          {/* Credibility note */}
          <div className="reveal mt-10 rounded-2xl border-l-4 border-forest-400 bg-forest-50 px-6 py-5">
            <div className="flex items-start gap-3">
              <Handshake className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" />
              <p className="text-sm leading-relaxed text-ink-700">
                22Yards is supported by a multidisciplinary ecosystem of partners. We do not
                display partner logos without formal approval.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="partner-form" className="scroll-mt-24 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="reveal max-w-2xl">
            <span className="text-sm font-medium tracking-wide-ish uppercase text-forest-700">Enquiry</span>
            <h2 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">
              Speak With Our Team
            </h2>
          </div>
          <div className="mt-10">
            <PartnerForm
              leadType="FINANCIAL_PARTNER"
              title="Speak With Our Team"
              subtitle="Tell us about your organisation and how you would like to collaborate with 22Yards."
              ctaLabel="Submit Partnership Enquiry"
              fields={[
                { label: 'Name', name: 'name', required: true, half: true },
                { label: 'Company', name: 'company', required: true, half: true },
                { label: 'Email', name: 'email', type: 'email', required: true, half: true },
                { label: 'Phone', name: 'phone', type: 'tel', required: true, half: true },
                {
                  label: 'Organisation Type',
                  name: 'organisation_type',
                  type: 'select',
                  required: true,
                  options: ['Bank', 'NBFC', 'Private Equity', 'Family Office', 'Hospitality Fund', 'Architect', 'PMC', 'Design Firm', 'Technology Partner', 'Sustainability Partner', 'Other'],
                },
                {
                  label: 'Partnership Interest',
                  name: 'partnership_interest',
                  type: 'select',
                  required: true,
                  options: ['Debt Financing', 'Equity Participation', 'Project Consultancy', 'Design Partnership', 'Technology Partnership', 'Sustainability Partnership', 'Other'],
                },
                { label: 'Message', name: 'message', type: 'textarea', placeholder: 'Tell us about your organisation and collaboration interest...' },
              ]}
            />
          </div>
          <div className="mt-8 text-center">
            <a
              href="/partner-with-us/landowners"
              className="group inline-flex items-center gap-2 text-sm font-medium text-forest-700 transition-colors hover:text-forest-900"
            >
              Are you a landowner? Bring us a destination
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
