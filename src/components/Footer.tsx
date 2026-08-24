import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Linkedin, ArrowRight } from 'lucide-react';
import { contactInfo, companyInfo } from '@/data/content';

const socialIcons: Record<string, typeof Facebook> = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
};

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-sand-100">
      {/* Enquiry band */}
      <div className="border-b border-sand-400/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <div className="overflow-hidden">
              <h3 className="reveal-text font-display text-3xl font-medium text-sand-50 sm:text-4xl text-balance">
                Partner with 22Yards
              </h3>
            </div>
            <p className="reveal-fade mt-3 max-w-md text-sm text-sand-100/60" style={{ transitionDelay: '0.2s' }}>
              Whether you have a destination, capital to deploy, or a brand to partner with,
              we would welcome the conversation. Let's build India's next generation of
              hospitality assets together.
            </p>
          </div>
          <Link
            to="/partner-with-us/landowners"
            className="btn-premium reveal-scale group inline-flex items-center gap-2 rounded-full bg-sand-300 px-7 py-3.5 text-sm font-medium text-ink-950 hover:bg-sand-200"
          >
            Partner With Us
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <img
              src="/22yards_logo_595207 copy 4.png"
              alt="22Yards — Hospitality Real Estate Platform"
              className="h-10 w-auto lg:h-11"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-sand-100/55">
              {companyInfo.description}
            </p>
            <div className="mt-6 flex gap-3">
              {Object.entries(contactInfo.socials).map(([name, url]) => {
                const Icon = socialIcons[name as keyof typeof socialIcons];
                return (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-sand-400/20 text-sand-100/60 transition-all duration-300 hover:border-sand-300 hover:text-sand-300"
                    aria-label={name}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          <FooterColumn
            title="Quick Navigation"
            links={[
              { label: 'Home', to: '/' },
              { label: 'Our Story', href: '/#about' },
              { label: 'What We Do', href: '/#how-it-works' },
              { label: 'Projects', href: '/#properties' },
              { label: 'Experience India', to: '/experience-india' },
              { label: 'Team', to: '/team' },
              { label: '22Yards Perspective', href: '/perspective' },
              { label: 'Contact', href: '/#contact' },
            ]}
          />
          <FooterColumn
            title="Partner With Us"
            links={[
              { label: 'Landowners', to: '/partner-with-us/landowners' },
              { label: 'Investors', to: '/partner-with-us/investors' },
              { label: 'Hotel Brands & Operators', to: '/partner-with-us/hotel-brands' },
              { label: 'Financial & Strategic Partners', to: '/partner-with-us/financial-strategic-partners' },
            ]}
          />
          <FooterColumn
            title="Get in Touch"
            links={[
              { label: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
              { label: contactInfo.email, href: `mailto:${contactInfo.email}` },
              { label: 'Madhapur Office', href: '/#contact' },
            ]}
          />
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-sand-400/10 pt-7 text-xs text-sand-100/40 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/#home" className="transition-colors hover:text-sand-100/70">Privacy Policy</a>
            <a href="/#home" className="transition-colors hover:text-sand-100/70">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface FooterLink {
  label: string;
  to?: string;
  href?: string;
}

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wide-ish text-sand-100/50">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((link, i) => (
          <li key={i}>
            {link.to ? (
              <Link
                to={link.to}
                className="text-sm text-sand-100/65 transition-colors hover:text-sand-300"
              >
                {link.label}
              </Link>
            ) : (
              <a
                href={link.href}
                className="text-sm text-sand-100/65 transition-colors hover:text-sand-300"
              >
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
