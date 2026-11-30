import { useState, useEffect } from 'react';
import { Phone, Menu, X, Sparkles } from 'lucide-react';
import { BRAND } from '../data/brand';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onEnquireClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-sandalwood/95 backdrop-blur-md shadow-sm border-b border-turmeric/20'
          : 'bg-sandalwood/90 backdrop-blur-sm border-b border-turmeric/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo + Title */}
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none"
          >
            {!logoError ? (
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-turmeric/70 shadow-sm group-hover:scale-105 transition-transform bg-white shrink-0">
                <img
                  src={BRAND.logo}
                  alt={`${BRAND.name} Logo`}
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-cover scale-[1.35]"
                />
              </div>
            ) : (
              <div className="w-11 h-11 rounded-full bg-forest border-2 border-turmeric flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5 text-turmeric" />
              </div>
            )}
            <div className="leading-tight">
              <span className="font-serif text-xl sm:text-2xl font-bold text-forest tracking-tight block">
                {BRAND.name}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-turmeric-dark font-medium block">
                {BRAND.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal hover:text-forest relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-turmeric after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-forest/25 text-forest text-sm font-semibold hover:bg-forest hover:text-sandalwood transition-colors"
            >
              <Phone className="w-4 h-4 text-turmeric-dark group-hover:text-turmeric" />
              <span>{BRAND.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={onEnquireClick}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-forest text-sandalwood text-sm font-semibold hover:bg-forest-light shadow-sm transition-all hover:shadow-md"
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-forest hover:bg-forest/10 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-sandalwood border-t border-turmeric/20 shadow-lg">
          <nav className="px-4 py-4 space-y-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-charcoal hover:bg-forest/5 hover:text-forest transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-3 border-t border-turmeric/20 flex flex-col gap-2.5">
              <a
                href={BRAND.phoneHref}
                onClick={handleLinkClick}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-forest text-forest text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                Call Now: {BRAND.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  handleLinkClick();
                  onEnquireClick();
                }}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-forest text-sandalwood text-sm font-semibold"
              >
                Enquire Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
