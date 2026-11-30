import { Sprout, ScrollText, HeartPulse, Award } from 'lucide-react';

const PILLARS = [
  {
    icon: Sprout,
    title: 'Pure Ingredients',
    description:
      'Ethically sourced wild Amla, Kashmir saffron, Nagori Ashwagandha, and cold-pressed oils free from synthetic fillers.',
  },
  {
    icon: ScrollText,
    title: 'Traditional Formulations',
    description:
      'Prepared strictly according to classical Charaka Samhita and Ashtanga Hridaya recipes using slow decoction methods.',
  },
  {
    icon: HeartPulse,
    title: 'Holistic Care',
    description:
      'Balanced remedies designed to harmonize Vata, Pitta, and Kapha doshas—addressing root wellness rather than quick fixes.',
  },
  {
    icon: Award,
    title: 'Modern Quality Standards',
    description:
      'Crafted in GMP-certified facilities with batch-level testing for purity, potency, and heavy-metal safety.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Brand Story */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-turmeric-dark">
              Our Heritage &amp; Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-tight">
              Ancient Wisdom, Crafted for Modern Living
            </h2>
            <p className="text-charcoal-muted leading-relaxed">
              At <strong className="text-forest">Vedas Ananda</strong>, we believe true health
              is a state of inner joy (<em>Ananda</em>) achieved when body, mind, and nature
              move in harmony. Born in the heart of Madhya Pradesh, our formulations bridge
              5,000-year-old Vedic apothecary science with contemporary hygiene and testing.
            </p>
            <p className="text-charcoal-muted leading-relaxed">
              Every jar of Chyawanprash, drop of Kumkumadi Tailam, and spoonful of Triphala
              is made in mindful batches—preserving the living prana of whole herbs without
              artificial fragrances, parabens, or harsh chemicals.
            </p>

            {/* Key stats strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-turmeric/25">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-forest">40+</p>
                <p className="text-xs text-charcoal-muted mt-0.5">Classical Herbs</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-forest">100%</p>
                <p className="text-xs text-charcoal-muted mt-0.5">Chemical-Free</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-forest">GMP</p>
                <p className="text-xs text-charcoal-muted mt-0.5">Certified Craft</p>
              </div>
            </div>
          </div>

          {/* 4 Core Pillar Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {PILLARS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group rounded-2xl bg-sandalwood border border-turmeric/25 p-6 shadow-card hover:shadow-soft hover:border-turmeric transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-forest text-turmeric flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-forest mb-2">{title}</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
