import { useState } from 'react';
import { Star, BadgeCheck, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);

  // Show 3 cards on desktop, rotating through all 5 reviews smoothly
  const visibleReviews = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(startIndex + offset) % TESTIMONIALS.length]
  );

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-sandalwood-dark/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-turmeric-dark">
              Trusted Across India
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
              Stories of Daily Balance &amp; Healing
            </h2>
            <p className="text-charcoal-muted text-sm sm:text-base">
              Real experiences from verified Vedas Ananda patrons across Indian homes.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="w-11 h-11 rounded-full bg-white border border-turmeric/35 text-forest hover:bg-forest hover:text-sandalwood flex items-center justify-center shadow-sm transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="w-11 h-11 rounded-full bg-white border border-turmeric/35 text-forest hover:bg-forest hover:text-sandalwood flex items-center justify-center shadow-sm transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-3xl bg-white border border-turmeric/25 p-7 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-turmeric text-turmeric"
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-turmeric/40" />
                </div>

                <p className="text-sm sm:text-base text-charcoal leading-relaxed italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-turmeric/20">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-serif font-bold text-forest text-base">
                      {review.name}
                    </p>
                    <p className="text-xs text-charcoal-muted">{review.city}</p>
                  </div>
                  {review.verified && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest/10 text-forest text-[11px] font-semibold">
                      <BadgeCheck className="w-3.5 h-3.5 text-forest" />
                      Verified Buyer
                    </span>
                  )}
                </div>
                <p className="text-xs font-medium text-turmeric-dark mt-2">
                  Purchased: {review.product}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === startIndex ? 'w-7 bg-forest' : 'w-2 bg-turmeric/50 hover:bg-turmeric'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
