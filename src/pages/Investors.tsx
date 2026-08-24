import { useSEO } from '@/hooks/useSEO';
import { PageHero } from '@/components/PageHero';
import { PartnerForm } from '@/components/PartnerForm';
import {
  investorOpportunities,
  investorOutcomes,
  riskDisclosures,
} from '@/data/extendedContent';
import {
  Building2,
  HardHat,
  TrendingUp,
  Layers,
  ShieldCheck,
  FileText,
  Wallet,
  LineChart,
  AlertTriangle,
  LogOut,
  Info,
  ShieldAlert,
} from 'lucide-react';
import type { LeadType } from '@/lib/supabase';

const HERO_IMAGE =
  'https://images.pexels.com/photos/14011664/pexels-photo-14011664.jpeg?auto=compress&cs=tinysrgb&w=1600';

const opportunityIcons = [
  Building2,
  HardHat,
  TrendingUp,
  Layers,
  ShieldCheck,
  FileText,
];

const outcomeIcons = [Wallet, LineChart, AlertTriangle, LogOut];

export default function Investors() {
  useSEO({
    title: 'Investment Opportunities | 22Yards',
    description:
      'Participate in professionally structured hospitality assets with 22Yards. Explore project-specific, development-stage, and income-generating opportunities. All investments carry risk.',
    path: '/investors',
    image: HERO_IMAGE,
  });

  return (
    <div className="bg-sand-50">
      <PageHero
        badge="Participate With 22Yards"
        title="Investment Opportunities"
        subtitle="Participate in professionally structured hospitality assets — destination-led hotels, resorts, and retreats developed and managed to institutional standards. Not the purchase of fractional units."
        image={HERO_IMAGE}
        ctaLabel="Explore Investment Opportunities"
        ctaHref="#investor-form"
      />

      {/* What Investment With 22Yards Means */}
      <section className="bg-sand-50 py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="reveal inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-4 py-2">
            <Info className="h-4 w-4 text-forest-700" />
            <span className="text-xs font-medium tracking-wide-ish text-forest-700 uppercase">
              Important Distinction
            </span>
          </div>
          <h2 className="reveal-text mt-6 font-display text-3xl font-medium text-ink-900 sm:text-4xl lg:text-5xl text-balance">
            What Investment With 22Yards Means
          </h2>
          <div className="mt-8 space-y-6 text-base leading-relaxed text-ink-700">
            <p className="reveal" data-stagger>
              Investment with 22Yards is participation in professionally
              structured hospitality assets. It is not the purchase of
              fractional units of property. Each opportunity is organised as a
              defined, structured participation in a specific project or asset —
              with clear terms, professional governance, and transparent
              documentation.
            </p>
            <p className="reveal" data-stagger>
              We focus on destination-led hospitality assets: branded hotels,
              resorts, retreats, and pilgrimage hospitality developed in places
              with genuine long-term demand. Our role spans destination
              discovery, development, brand partnerships, asset management, and
              performance improvement — bringing institutional discipline to
              every stage.
            </p>
            <p className="reveal" data-stagger>
              Every opportunity comes with defined risk factors, clear
              documentation, and a professional governance framework. We do not
              guarantee returns, assured appreciation, or risk-free investment.
              We do commit to transparency, disciplined execution, and honest
              communication about the risks and possibilities of each asset.
            </p>
          </div>
        </div>
      </section>

      {/* Investor Opportunities */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="reveal text-sm font-medium tracking-wide-ish text-forest-700 uppercase">
              Ways to Participate
            </span>
            <h2 className="reveal-text mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl lg:text-5xl">
              Investment Opportunities
            </h2>
            <p className="reveal mt-4 text-base leading-relaxed text-ink-600">
              A range of structured participation models, each with defined
              scope, governance, and documentation — tailored to the stage and
              nature of the underlying hospitality asset.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {investorOpportunities.map((opp, i) => {
              const Icon = opportunityIcons[i] ?? Building2;
              return (
                <div
                  key={opp.title}
                  className="reveal group flex flex-col rounded-2xl border border-ink-100 bg-sand-50 p-8 transition-all duration-300 hover:border-forest-300 hover:shadow-lg hover:shadow-forest-900/5"
                  data-stagger
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest-700 transition-colors duration-300 group-hover:bg-forest-700 group-hover:text-sand-50">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-medium text-ink-900">
                    {opp.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    {opp.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Investor Outcomes */}
      <section className="bg-sand-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="reveal text-sm font-medium tracking-wide-ish text-forest-700 uppercase">
              Understanding the Possibilities
            </span>
            <h2 className="reveal-text mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl lg:text-5xl">
              Potential Outcomes & Considerations
            </h2>
            <p className="reveal mt-4 text-base leading-relaxed text-ink-600">
              Hospitality assets can produce meaningful outcomes over time. They
              also carry real risk. The following is offered to frame the
              possibilities honestly — not as a projection or a guarantee.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {investorOutcomes.map((outcome, i) => {
              const Icon = outcomeIcons[i] ?? Wallet;
              const isRisk = i === 2;
              return (
                <div
                  key={outcome.title}
                  className={`reveal flex gap-5 rounded-2xl border bg-white p-8 transition-all duration-300 hover:shadow-lg ${
                    isRisk
                      ? 'border-clay-200 hover:shadow-clay-900/5'
                      : 'border-ink-100 hover:border-forest-300 hover:shadow-forest-900/5'
                  }`}
                  data-stagger
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      isRisk
                        ? 'bg-clay-50 text-clay-600'
                        : 'bg-forest-50 text-forest-700'
                    }`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-medium text-ink-900">
                      {outcome.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      {outcome.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Risk Disclosures */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="rounded-3xl border-2 border-clay-200 bg-clay-50/40 p-8 lg:p-12">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-clay-100 text-clay-700">
                <ShieldAlert className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="reveal-text font-display text-3xl font-medium text-ink-900 sm:text-4xl">
                  Risk Disclosures
                </h2>
                <p className="reveal mt-3 max-w-2xl text-base leading-relaxed text-ink-600">
                  The following disclosures are provided for transparency and
                  do not constitute investment advice. All investments carry
                  risk, and you should review all documentation carefully and
                  seek independent professional advice before making any
                  decision.
                </p>
              </div>
            </div>

            <div className="mt-10 divide-y divide-clay-200/70 rounded-2xl border border-clay-200 bg-white">
              {riskDisclosures.map((risk) => (
                <div
                  key={risk.title}
                  className="reveal flex gap-4 p-6 lg:p-7"
                  data-stagger
                >
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-clay-600"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="font-display text-lg font-medium text-ink-900">
                      {risk.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      {risk.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="reveal mt-6 text-sm italic leading-relaxed text-clay-800">
              This information does not constitute investment advice, an offer to
              sell, or a solicitation to buy any security or participation.
              Specific opportunities, where available, will be governed by
              detailed documentation that should be reviewed in full.
            </p>
          </div>
        </div>
      </section>

      {/* Investor Enquiry Form */}
      <section id="investor-form" className="bg-sand-50 py-16 lg:py-24 scroll-mt-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="reveal-fade mb-10 text-center">
            <span className="text-sm font-medium tracking-wide-ish text-forest-700 uppercase">
              Get in Touch
            </span>
            <h2 className="reveal-text mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl lg:text-5xl">
              Explore Investment Opportunities
            </h2>
            <p className="reveal mt-4 text-lg leading-relaxed text-ink-600">
              Tell us about your investment goals and our team will share
              relevant opportunities.
            </p>
          </div>

          <PartnerForm
            leadType={'INVESTOR' as LeadType}
            title="Explore Investment Opportunities"
            subtitle="Tell us about your investment goals and our team will share relevant opportunities."
            ctaLabel="Submit Enquiry"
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
                label: 'Email',
                name: 'email',
                type: 'email',
                required: true,
                placeholder: 'you@example.com',
                half: true,
              },
              {
                label: 'Phone',
                name: 'phone',
                type: 'tel',
                required: true,
                placeholder: '+91 98XXX XXXXX',
                half: true,
              },
              {
                label: 'Investment Experience',
                name: 'investmentExperience',
                type: 'select',
                required: false,
                options: [
                  'New to Hospitality',
                  'Some Experience',
                  'Experienced Investor',
                ],
                half: true,
              },
              {
                label: 'Investment Interest',
                name: 'investmentInterest',
                type: 'select',
                required: true,
                options: [
                  'Hospitality Hotels',
                  'Resorts',
                  'Retreats',
                  'Pilgrimage Hospitality',
                  'Mixed Portfolio',
                ],
              },
              {
                label: 'Preferred Investment Type',
                name: 'preferredInvestmentType',
                type: 'select',
                required: true,
                options: [
                  'Project-Specific',
                  'Development-Stage',
                  'Income-Generating',
                  'Structured Participation',
                ],
              },
              {
                label: 'Location / Project Interest',
                name: 'locationInterest',
                type: 'text',
                required: false,
                placeholder: 'e.g. Shirdi, Hyderabad, or a specific project',
              },
              {
                label: 'Message',
                name: 'message',
                type: 'textarea',
                required: false,
                placeholder: 'Tell us about your investment goals, timeline, and any questions.',
              },
            ]}
          />

          <div className="reveal-fade mt-8 flex items-start gap-3 rounded-2xl border border-clay-200 bg-clay-50 px-6 py-5">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-clay-600"
              strokeWidth={1.5}
            />
            <p className="text-sm leading-relaxed text-clay-800">
              All investments carry risk. 22Yards does not guarantee returns,
              assured appreciation, or risk-free investment. Please review all
              documentation carefully before making any decision. This
              information does not constitute investment advice.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
