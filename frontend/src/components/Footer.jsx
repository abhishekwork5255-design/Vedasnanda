import { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, Sparkles } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/brand';
import { PRODUCTS } from '../data/products';

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-forest-dark text-sandalwood border-t border-turmeric/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Bio */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              {!logoError ? (
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-turmeric/80 bg-white shrink-0">
                  <img
                    src={BRAND.logo}
                    alt={`${BRAND.name} Logo`}
                    onError={() => setLogoError(true)}
                    className="w-full h-full object-cover scale-[1.35]"
                  />
                </div>
              ) : (
                <div className="w-11 h-11 rounded-full bg-forest border-2 border-turmeric flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-turmeric" />
                </div>
              )}
              <div>
                <span className="font-serif text-xl font-bold text-sandalwood block">
                  {BRAND.name}
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-turmeric">
                  {BRAND.tagline}
                </span>
              </div>
            </div>

            <p className="text-sm text-sandalwood/75 leading-relaxed">
              Dedicated to preserving authentic Vedic formulations through wild-harvested
              Indian botanicals, slow traditional preparation, and uncompromising purity.
            </p>

            {/* Social Media Placeholders */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#contact"
                aria-label="Vedas Ananda Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-turmeric hover:text-forest flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Vedas Ananda Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-turmeric hover:text-forest flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Vedas Ananda YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-turmeric hover:text-forest flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-base font-bold text-turmeric">Quick Links</h4>
            <ul className="space-y-2 text-sm text-sandalwood/80">
              <li>
                <a href="#home" className="hover:text-turmeric transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-turmeric transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-turmeric transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-turmeric transition-colors">
                  Key Herbs
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-turmeric transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-turmeric transition-colors">
                  Contact &amp; Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-bold text-turmeric">
              Ayurvedic Remedies
            </h4>
            <ul className="space-y-2 text-sm text-sandalwood/80">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a href="#products" className="hover:text-turmeric transition-colors">
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-bold text-turmeric">Contact Info</h4>
            <ul className="space-y-3 text-sm text-sandalwood/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-turmeric shrink-0 mt-0.5" />
                <a
                  href={BRAND.phoneHref}
                  className="hover:text-turmeric transition-colors font-medium"
                >
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-turmeric shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {BRAND.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block hover:text-turmeric transition-colors break-all"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-turmeric shrink-0 mt-0.5" />
                <span className="leading-relaxed">{BRAND.address}</span>
              </li>
            </ul>

            <a
              href={getWhatsAppUrl('Hello Vedas Ananda, I have an enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs font-semibold uppercase tracking-wider text-turmeric hover:underline"
            >
              Order via WhatsApp &rarr;
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sandalwood/65">
          <p>
            &copy; {new Date().getFullYear()} <strong className="text-sandalwood">Vedas Ananda</strong>. All rights reserved.
          </p>
          <p>
            Pure Ayurveda, Timeless Wellness &bull; Traditional formulations crafted with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
