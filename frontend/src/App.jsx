import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import IngredientsSection from './components/IngredientsSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Toast from './components/Toast';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState('');
  const [toast, setToast] = useState(null);

  const scrollToContact = useCallback((productName = '') => {
    if (typeof productName === 'string' && productName) {
      setSelectedProduct(productName);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-sandalwood text-charcoal">
      <Navbar onEnquireClick={() => scrollToContact('')} />

      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ProductsSection onEnquireProduct={scrollToContact} />
        <IngredientsSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection
          selectedProduct={selectedProduct}
          onNotify={(payload) => setToast(payload)}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
