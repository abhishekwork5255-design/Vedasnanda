import { useEffect } from 'react';
import { X, CheckCircle2, MessageCircle, Leaf, Sparkles, Clock } from 'lucide-react';
import { getWhatsAppUrl } from '../data/brand';
import ImageWithFallback from './ImageWithFallback';

export default function ProductModal({ product, onClose, onEnquireProduct }) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappLink = getWhatsAppUrl(
    `Hello Vedas Ananda, I would like to enquire about ${product.name} (${product.packSize} - ₹${product.price}).`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-dark/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-sandalwood border border-turmeric/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 text-forest hover:bg-forest hover:text-sandalwood flex items-center justify-center shadow-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-12">
          {/* Product Image */}
          <div className="md:col-span-5 bg-[#F4EFE6] relative min-h-[280px] flex items-center justify-center">
            <ImageWithFallback
              src={product.image}
              fallbackSrc={product.fallbackImage}
              alt={product.name}
              className="w-full h-full object-contain"
              fallbackLabel={product.name}
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-forest text-turmeric text-xs font-bold tracking-wide shadow">
                {product.badge}
              </span>
            )}
          </div>

          {/* Product Details */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-turmeric-dark">
                {product.category}
              </span>
              <h3
                id="modal-product-title"
                className="font-serif text-2xl sm:text-3xl font-bold text-forest mt-1"
              >
                {product.name}
              </h3>
              <p className="text-sm text-charcoal-muted mt-1">{product.subtitle}</p>
            </div>

            {/* Price & Pack Size */}
            <div className="flex flex-wrap items-baseline gap-3 pb-4 border-b border-turmeric/25">
              <span className="text-2xl font-bold text-forest">₹{product.price}</span>
              {product.mrp && (
                <span className="text-sm text-charcoal-muted line-through">₹{product.mrp}</span>
              )}
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-turmeric/20 text-forest">
                {product.packSize}
              </span>
            </div>

            <p className="text-sm text-charcoal leading-relaxed">{product.shortDescription}</p>

            {/* Benefits */}
            <div>
              <h4 className="font-serif text-base font-bold text-forest flex items-center gap-2 mb-2.5">
                <Sparkles className="w-4 h-4 text-turmeric-dark" />
                Key Wellness Benefits
              </h4>
              <ul className="space-y-2">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-sm text-charcoal-muted">
                    <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Ingredients */}
            <div className="rounded-xl bg-white/80 border border-turmeric/25 p-4">
              <h4 className="font-serif text-sm font-bold text-forest flex items-center gap-2 mb-1.5">
                <Leaf className="w-4 h-4 text-forest" />
                Authentic Ingredients
              </h4>
              <p className="text-xs text-charcoal-muted leading-relaxed">
                {product.ingredientsDetail}
              </p>
            </div>

            {/* Dosage */}
            <div className="rounded-xl bg-forest/5 border border-forest/15 p-4">
              <h4 className="font-serif text-sm font-bold text-forest flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-turmeric-dark" />
                Recommended Usage &amp; Dosage
              </h4>
              <p className="text-xs text-charcoal-muted leading-relaxed">{product.dosage}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-forest text-sandalwood text-sm font-semibold hover:bg-forest-light transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-turmeric" />
                Order on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEnquireProduct(product.name);
                }}
                className="flex-1 inline-flex items-center justify-center px-5 py-3 rounded-full border border-forest text-forest text-sm font-semibold hover:bg-forest/5 transition-colors"
              >
                Send Enquiry Form
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
