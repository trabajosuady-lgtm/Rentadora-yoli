import { useState, useEffect } from 'react';
import { Sparkles, CalendarRange, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Paquetes', id: '#paquetes' },
    { label: 'Galería', id: '#galeria' },
    { label: 'Cómo Funciona', id: '#comofunciona' },
    { label: 'Calendario', id: '#calendario' },
    { label: 'Contacto', id: '#contacto' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        isScrolled
          ? 'bg-ivory/90 backdrop-blur-md border-b border-platinum/40 py-3 shadow-[0_10px_35px_-12px_rgba(200,162,58,0.12)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="bg-white p-1.5 rounded-full border border-gold/10 shadow-sm group-hover:scale-105 transition-transform duration-300">
            <img
              src="https://lh3.googleusercontent.com/aida/ADBb0ujrDJR0-C9MQIhDhnbipzIeP4pYkfmY9eCbvL2qIKXA63iku5zKzHADZJ_J3PIfb0G8QLXWWcrgmO6IqwCxoYXKFOL88gDHZPdQRAKd4EHf6vTZKRTCcJDFNEdmgEQeXMOXYWK21DR9iTSheWANwHtjs_qV4z0cIGU8if2bp2XvhxDZugvI9cfCvQmQAXrhFe7pin5l93YkDhQ503y-c8XDvWMai47eYjDQH_v8UKoYnAo2fDrhz3vETXOvEjFt54l16YOk6qKhZg"
              alt="Rentadora Yoli Eventos Premium Logo"
              className="h-10 w-10 object-contain rounded-full referrerpolicy=no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-soft-black italic group-hover:text-gold transition-colors">
              Rentadora Yoli
            </span>
            <span className="font-sans text-[9px] uppercase tracking-widest text-gold -mt-1 font-bold">
              Mérida Boutique
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6 font-sans text-xs font-semibold uppercase tracking-wider text-soft-black/80">
            {menuItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.id}
                  className="hover:text-gold transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold hover:after:w-full after:transition-all after:duration-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={onOpenBooking}
            className="bg-gold hover:bg-gold-hover text-white font-sans text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-full transition-all shadow-[0_4px_12px_rgba(200,162,58,0.15)] hover:shadow-[0_6px_18px_rgba(200,162,58,0.25)] flex items-center gap-2"
          >
            <CalendarRange className="w-3.5 h-3.5" />
            Reservar Consulta
          </button>
        </div>

        {/* Mobile menu and triggers */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={onOpenBooking}
            className="bg-gold hover:bg-gold-hover text-white p-2 rounded-full transition-all shadow-md focus:outline-none"
            aria-label="Reservar"
          >
            <CalendarRange className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="text-soft-black p-2 rounded-lg hover:bg-gold/10 transition-colors"
            aria-label="Menú móvil"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-ivory border-b border-platinum/60 px-4 py-6 space-y-4 shadow-xl font-sans animate-fade-in">
          <ul className="space-y-3 text-sm font-semibold uppercase tracking-wider text-soft-black/80">
            {menuItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.id}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 border-b border-platinum/30 hover:text-gold transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full bg-gold hover:bg-gold-hover text-white font-sans text-xs font-bold uppercase tracking-widest py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
          >
            <CalendarRange className="w-4 h-4" />
            Reservar Consulta Mágica
          </button>
        </div>
      )}
    </nav>
  );
}
