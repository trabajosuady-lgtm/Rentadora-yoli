import { Video, Calendar, Sparkles } from 'lucide-react';

interface CtaSectionProps {
  onOpenBooking: () => void;
}

export default function CtaSection({ onOpenBooking }: CtaSectionProps) {
  return (
    <section className="bg-ivory py-16 md:py-24 relative overflow-hidden" id="calendario">
      {/* Decorative gradient shadows background */}
      <div className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[600px] h-[300px] bg-gold/5 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-br from-white via-[#FCFAF7] to-[#F6F1EA] p-8 md:p-16 rounded-[2.5rem] border border-gold/15 shadow-gold-soft text-center max-w-4xl mx-auto space-y-8 relative overflow-hidden group">
          
          {/* Sparkly corner lights */}
          <div className="absolute top-4 left-4 bg-gold/10 p-2 rounded-full opacity-60">
            <Sparkles className="w-4 h-4 text-gold" />
          </div>
          
          {/* Main content body */}
          <div className="space-y-4 max-w-xl mx-auto">
            <div className="inline-flex items-center gap-1.5 text-gold text-xs font-bold uppercase tracking-wider bg-gold/10 px-3.5 py-1 rounded-full">
              <Video className="w-3.5 h-3.5 text-gold" />
              SOPORTE UNO A UNO
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-black font-semi-bold leading-tight">
              Agenda una Consultoría Personalizada
            </h2>
            
            <p className="font-sans text-xs sm:text-sm text-soft-black/75 leading-relaxed font-normal">
              Reserva una sesión virtual privada de 15 minutos vía Zoom o Google Meet sin costo alguno. Diseñemos la ambientación, revisemos croquis de espacio y definamos el montaje boutique ideal para tu evento.
            </p>
          </div>

          {/* Quick meeting features list badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] font-semibold text-soft-black/70">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Disponibilidad inmediata
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-gold rounded-full" />
              Sin compromisos
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-gold rounded-full" />
              Guía técnica senior
            </span>
          </div>

          {/* Trigger action CTA button */}
          <div className="pt-2">
            <button
              onClick={onOpenBooking}
              className="bg-gold hover:bg-gold-hover text-white font-sans text-xs font-bold uppercase tracking-widest px-10 py-5 rounded-full transition-all shadow-lg hover:shadow-xl hover:shadow-gold/20 hover:-translate-y-0.5 inline-flex items-center gap-2.5 select-none"
            >
              <Calendar className="w-4 h-4" />
              Agendar Videollamada
            </button>
          </div>

          <p className="text-[10px] text-soft-black/40 italic font-normal">
            Se abrirá un selector de fecha en tiempo real estilo Calendly.
          </p>
        </div>
      </div>
    </section>
  );
}
