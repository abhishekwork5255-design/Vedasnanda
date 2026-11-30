import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/faqs';

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-turmeric-dark">
            <HelpCircle className="w-3.5 h-3.5" />
            Wellness Guidance
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
            Frequently Asked Questions
          </h2>
          <p className="text-charcoal-muted text-sm sm:text-base">
            Clear answers on purity, daily usage, pan-India delivery, and Ayurvedic consultation.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-sandalwood border-turmeric shadow-sm'
                    : 'bg-sandalwood/50 border-turmeric/25 hover:border-turmeric/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-forest">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-turmeric-dark shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-charcoal-muted leading-relaxed border-t border-turmeric/15 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
