import { Sparkles, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { FREQUENT_QUESTIONS } from '../data';

export default function Footer() {
  return (
    <footer className="bg-ivory border-t border-platinum pt-20 pb-10" id="contacto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Q&A Section first - inside footer! Very cohesive layout */}
        <div className="border-b border-platinum/60 pb-16 mb-16 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-bold text-gold uppercase tracking-widest bg-gold/10 px-2.5 py-0.5 rounded-full">PLANNING DE SEGURIDAD</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-semi-bold text-soft-black">Preguntas Frecuentes</h3>
            <p className="text-xs text-soft-black/60 font-normal">Todo lo que necesitas saber antes del montaje de tus sueños en Mérida, Yucatán.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {FREQUENT_QUESTIONS.map((fq, idx) => (
              <div key={idx} className="space-y-2 border-l-2 border-gold/40 pl-4 text-left">
                <h4 className="font-serif font-bold text-base text-soft-black">{fq.question}</h4>
                <p className="font-sans text-xs text-soft-black/70 leading-relaxed font-normal">{fq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-left mb-16">
          
          {/* Logo brand info cols */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1.5 rounded-full border border-gold/10">
                <img
                  src="https://lh3.googleusercontent.com/aida/ADBb0ujrDJR0-C9MQIhDhnbipzIeP4pYkfmY9eCbvL2qIKXA63iku5zKzHADZJ_J3PIfb0G8QLXWWcrgmO6IqwCxoYXKFOL88gDHZPdQRAKd4EHf6vTZKRTCcJDFNEdmgEQeXMOXYWK21DR9iTSheWANwHtjs_qV4z0cIGU8if2bp2XvhxDZugvI9cfCvQmQAXrhFe7pin5l93YkDhQ503y-c8XDvWMai47eYjDQH_v8UKoYnAo2fDrhz3vETXOvEjFt54l16YOk6qKhZg"
                  alt="Rentadora Yoli Brand Logo Chandelier"
                  className="h-10 w-10 object-contain rounded-full referrerpolicy=no-referrer"
                />
              </div>
              <span className="font-serif text-2xl font-bold italic tracking-tight text-soft-black">Rentadora Yoli</span>
            </div>
            
            <p className="font-sans text-xs text-soft-black/70 leading-relaxed font-normal max-w-sm">
              Inspirados en marcas premium de decoración de interiores, mobiliarios boutique e infancias memorables. Atendiendo de forma integral desde la icónica ciudad de Mérida, Yucatán.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white border border-platinum hover:border-gold hover:text-gold flex items-center justify-center text-soft-black/60 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white border border-platinum hover:border-gold hover:text-gold flex items-center justify-center text-soft-black/60 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-1 hidden lg:block" />

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold text-left">Documentos Legales</h4>
            <ul className="space-y-2.5 text-xs text-soft-black/70 font-medium">
              <li><a href="#" className="hover:text-gold transition-colors block py-0.5">Aviso de Privacidad</a></li>
              <li><a href="#" className="hover:text-gold transition-colors block py-0.5">Términos de Servicio y Rentas</a></li>
              <li><a href="#" className="hover:text-gold transition-colors block py-0.5">Políticas de Cancelación por Clima</a></li>
              <li><a href="#" className="hover:text-gold transition-colors block py-0.5">Soporte Técnico Especial</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold text-left">Canales Directos</h4>
            <ul className="space-y-3 text-xs text-soft-black/70 font-medium font-sans">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>Col. Centro, Calle 60, Mérida, Yucatán, CP 97000.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold" />
                <span>+52 (999) 314 1592</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold" />
                <span>hola@rentadorayoli.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Foot copyright details slider */}
        <div className="border-t border-platinum pb-4 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-soft-black/60 font-medium">
          <p>© 2026 Rentadora Yoli Eventos Premium. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            Mérida, México <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            Bespoke Atelier Design
          </p>
        </div>

      </div>
    </footer>
  );
}
