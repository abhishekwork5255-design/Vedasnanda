import { Leaf, MapPin, ShieldCheck, SunMedium, Droplets } from 'lucide-react';
import { KEY_INGREDIENTS } from '../data/ingredients';

const AYURVEDA_WHY = [
  {
    icon: SunMedium,
    title: 'Root-Cause Harmony',
    description:
      'Classical formulations work with your body’s natural intelligence rather than temporarily masking symptoms.',
  },
  {
    icon: Droplets,
    title: 'Zero Synthetic Shortcuts',
    description:
      'No parabens, sulfates, mineral oils, or artificial colours—only cold-pressed oils, wild honey, and whole botanicals.',
  },
  {
    icon: ShieldCheck,
    title: 'Single-Origin Potency',
    description:
      'We harvest herbs in their peak ritu (season) from trusted Indian regions like Kashmir, Nagaur, and the Vindhyas.',
  },
];

export default function IngredientsSection() {
  return (
    <section id="benefits" className="py-20 bg-forest text-sandalwood relative overflow-hidden">
      {/* Subtle golden accents */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-96 h-96 rounded-full bg-turmeric/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-turmeric/10 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-turmeric">
            Why Choose Ayurveda
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-sandalwood">
            Sacred Botanicals at the Heart of Every Remedy
          </h2>
          <p className="text-sandalwood/80 text-sm sm:text-base">
            Every herb in a Vedas Ananda formulation is selected for purity, origin, and
            synergistic potency.
          </p>
        </div>

        {/* 6 Key Herbs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {KEY_INGREDIENTS.map((herb) => (
            <div
              key={herb.name}
              className="rounded-2xl bg-forest-dark/60 border border-turmeric/25 p-6 hover:border-turmeric/60 transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-serif text-xl font-bold text-sandalwood">
                    {herb.name}
                  </h3>
                  <p className="text-xs text-turmeric mt-0.5">{herb.sanskrit}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-turmeric/15 border border-turmeric/30 flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5 text-turmeric" />
                </div>
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-turmeric-light mb-2">
                {herb.benefit}
              </p>
              <p className="text-sm text-sandalwood/80 leading-relaxed mb-4">
                {herb.description}
              </p>

              <div className="inline-flex items-center gap-1.5 text-xs text-sandalwood/70 pt-3 border-t border-turmeric/15 w-full">
                <MapPin className="w-3.5 h-3.5 text-turmeric shrink-0" />
                <span>Sourced from: {herb.origin}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Why Ayurveda 3-Column Strip */}
        <div className="grid md:grid-cols-3 gap-6 rounded-3xl bg-sandalwood/10 border border-turmeric/25 p-6 sm:p-8 backdrop-blur-sm">
          {AYURVEDA_WHY.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-turmeric text-forest flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-sandalwood">{title}</h4>
                <p className="text-sm text-sandalwood/80 mt-1 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
