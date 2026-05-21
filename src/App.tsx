import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import PartyBuilder from './components/PartyBuilder';
import AddMagic from './components/AddMagic';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSummary, setBookingSummary] = useState('');
  const [bookingTotal, setBookingTotal] = useState(0);

  // Smooth scroll handler
  const scrollToAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Callback to open modal with custom quotes pre-filled
  const openBookingWithQuote = (summary: string, total: number) => {
    setBookingSummary(summary);
    setBookingTotal(total);
    setIsBookingOpen(true);
  };

  // General opening (can calculate what is in localStorage)
  const openBookingGeneral = () => {
    let summary = '';
    let total = 0;
    
    try {
      const saved = localStorage.getItem('rentadora_yoli_selected_items');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length > 0) {
          summary = parsed.map((si: any) => `${si.item.name} (x${si.quantity})`).join(', ');
          
          const subtotal = parsed.reduce((totalVal: number, cur: any) => {
            return totalVal + (cur.item.price * cur.quantity);
          }, 0);
          
          const savedIva = localStorage.getItem('rentadora_yoli_iva_toggle');
          const includeIva = savedIva === 'true';
          const iva = includeIva ? (subtotal * 0.16) : 0;
          total = subtotal > 0 ? (subtotal + 500 + iva) : 0;
        }
      }
    } catch (e) {
      console.error(e);
    }

    setBookingSummary(summary);
    setBookingTotal(total);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-beige-bg text-soft-black selection:bg-gold/35 selection:text-soft-black antialiased">
      {/* 1. HEADER */}
      <Header onOpenBooking={openBookingGeneral} />

      {/* 2. HERO */}
      <Hero onStartBuilder={() => scrollToAnchor('paquetes')} />

      {/* 3. BENEFICIOS */}
      <Benefits />

      {/* 4. CONSTRUYE TU EXPERIENCIA (Interactive Builder with quote calculator) */}
      <PartyBuilder onOpenBooking={openBookingWithQuote} />

      {/* 5. AÑADE MÁS MAGIA (Ecommerce Cards) */}
      <AddMagic />

      {/* 6. CTA SECTION */}
      <CtaSection onOpenBooking={openBookingGeneral} />

      {/* 7. FOOTER & Q&A */}
      <Footer />

      {/* 8. MODAL DE CALENDARIO Y RESERVAS */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preSelectedItemsSummary={bookingSummary}
        selectedTotal={bookingTotal}
      />
    </div>
  );
}
