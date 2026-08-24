import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, UserCircle } from 'lucide-react';

interface NavLinkDef {
  label: string;
  to?: string;
  href?: string;
  children?: { label: string; to?: string; href?: string }[];
}

const navLinks: NavLinkDef[] = [
  {
    label: 'What We Do',
    href: '/#how-it-works',
    children: [
      { label: 'Destination Discovery', href: '/#how-it-works' },
      { label: 'Hospitality Development', href: '/#realise-value' },
      { label: 'Project Structuring', href: '/#how-it-works' },
      { label: 'Brand & Operator Partnerships', to: '/partner-with-us/hotel-brands' },
      { label: 'Asset Management', href: '/#realise-value' },
      { label: 'Investment Opportunities', to: '/partner-with-us/investors' },
    ],
  },
  { label: 'Our Growth Portfolio', href: '/#properties' },
  {
    label: 'Partner With Us',
    to: '/partner-with-us/landowners',
    children: [
      { label: 'Landowners', to: '/partner-with-us/landowners' },
      { label: 'Investors', to: '/partner-with-us/investors' },
      { label: 'Hotel Brands & Operators', to: '/partner-with-us/hotel-brands' },
      { label: 'Financial & Strategic Partners', to: '/partner-with-us/financial-strategic-partners' },
    ],
  },
  { label: '22Yards Perspective', to: '/perspective' },
  { label: 'Team', to: '/team' },
  { label: 'Experience India', to: '/experience-india' },
  { label: 'Contact Us', href: '/#contact' },
  { label: 'Our Story', to: '/our-story' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled;

  const renderLink = (link: NavLinkDef) => {
    const baseClass = `nav-underline flex items-center gap-1 text-sm font-medium transition-colors duration-300 ${
      isTransparent ? 'text-white/90 hover:text-white' : 'text-ink-700 hover:text-forest-700'
    }`;

    if (link.to) {
      return (
        <Link to={link.to} className={baseClass}>
          {link.label}
          {link.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
        </Link>
      );
    }
    return (
      <a href={link.href} className={baseClass}>
        {link.label}
        {link.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
      </a>
    );
  };

  const renderChildLink = (child: { label: string; to?: string; href?: string }) => {
    const cls = 'block border-b border-ink-100/60 px-4 py-3 text-sm text-ink-700 transition-colors last:border-0 hover:bg-forest-50 hover:text-forest-800';
    if (child.to) {
      return <Link key={child.label} to={child.to} className={cls} onClick={() => setMobileOpen(false)}>{child.label}</Link>;
    }
    return <a key={child.label} href={child.href} className={cls}>{child.label}</a>;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isTransparent
          ? 'bg-transparent'
          : 'bg-sand-50/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(50,46,37,0.08)]'
      }`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-3.5 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex h-9 shrink-0 items-center lg:h-10"
          onClick={() => setMobileOpen(false)}
        >
          {isTransparent ? (
            <div
              className="flex h-full items-center"
              role="img"
              aria-label="22Yards — Hospitality Real Estate Platform"
            >
              <img
                src="/22yards-bronze-green-symbol-transparent.png"
                alt=""
                className="h-9 w-10 shrink-0 object-contain"
              />
              <span className="relative -ml-1 h-full w-[88px] overflow-hidden" aria-hidden="true">
                <img
                  src="/22yards_logo_595207 copy 5.png"
                  alt=""
                  className="absolute left-[-27px] top-0 h-full w-auto max-w-none object-contain"
                />
              </span>
            </div>
          ) : (
            <img
              src="/22yards-navbar-scrolled.jpeg"
              alt="22Yards — Hospitality Real Estate Platform"
              className="h-12 w-auto max-w-[190px] object-contain object-left transition-opacity duration-300 lg:max-w-[230px]"
            />
          )}
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li
              key={link.label}
              className="relative"
              onMouseEnter={() => link.children && setOpenDropdown(link.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              {renderLink(link)}
              {link.children && openDropdown === link.label && (
                <div className="absolute left-0 top-full pt-3">
                  <div className="w-80 overflow-hidden rounded-xl border border-ink-100 bg-sand-50 shadow-xl shadow-ink-900/10">
                    {link.children.map((child) => renderChildLink(child))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Right side CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="/#contact"
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors duration-300 ${
              isTransparent ? 'text-white/90 hover:text-white' : 'text-ink-700 hover:text-forest-700'
            }`}
          >
            <UserCircle className="h-4 w-4" />
            Login
          </a>
          <a
            href="/#contact"
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
              isTransparent
                ? 'border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                : 'bg-forest-700 text-sand-50 hover:bg-forest-800'
            }`}
          >
            Register
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className={`lg:hidden ${isTransparent ? 'text-white' : 'text-ink-900'}`}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden">
          <div className="max-h-[calc(100vh-72px)] overflow-y-auto bg-sand-50 px-6 pb-8">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.label} className="border-b border-ink-100">
                  {link.to ? (
                    <Link
                      to={link.to}
                      className="block py-3.5 text-base font-medium text-ink-800"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="block py-3.5 text-base font-medium text-ink-800"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </a>
                  )}
                  {link.children && (
                    <ul className="pb-3">
                      {link.children.map((child) => (
                        <li key={child.label}>
                          {child.to ? (
                            <Link
                              to={child.to}
                              className="block py-2 pl-4 text-sm text-ink-600"
                              onClick={() => setMobileOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ) : (
                            <a
                              href={child.href}
                              className="block py-2 pl-4 text-sm text-ink-600"
                              onClick={() => setMobileOpen(false)}
                            >
                              {child.label}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-3">
              <a
                href="/#contact"
                className="flex-1 rounded-full border border-ink-200 px-5 py-3 text-center text-sm font-medium text-ink-700"
                onClick={() => setMobileOpen(false)}
              >
                Login
              </a>
              <a
                href="/#contact"
                className="flex-1 rounded-full bg-forest-700 px-5 py-3 text-center text-sm font-medium text-sand-50"
                onClick={() => setMobileOpen(false)}
              >
                Register
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
