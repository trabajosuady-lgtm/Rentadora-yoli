import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function AddMagic() {
  const cards = [
    {
      title: 'Carritos de Snacks',
      desc: 'Palomitas de maíz gourmet elaboradas con aceites premium, algodones de azúcar rosados hilados al momento y barras completas de golosinas en carritos vintage.',
      badge: '¡Popular!',
      badgeColor: 'bg-rose-500 text-white',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHF9TBLjVR9-dmJMGAmU2cSrRYoqP1HQtJ7qLrv-of7tvN2Zgfgi6hdqoWcYXCWcw_yyv1RPUQhMKmCWcH3iwZvxcOFLVYlHVWjvYEsZDNCGQjSj9zD_pSP1_ODlbB1GsyrbEIlKgVB3Am0EwG4Fw7fD49MqaOVJUeEee4LFPqvAdbVq0lUJ8fkhoOPeE0agNlimncqzBmzm-8sT_yiLBnowcNtiVMsnOIl6-xh3TL3MgOrYtCW2LrWyYWi5A1Ng5G22TEI300Uws'
    },
    {
      title: 'Animación Profesional',
      desc: 'Elencos artísticos entrenados con personajes de alta costura, maquillaje facial premium e hipoalergénico, y shows interactivos coordinados por cuenta-cuentos.',
      badge: 'Boutique',
      badgeColor: 'bg-gold text-white',
      imageUrl: 'https://lh3.googleusercontent.com/aida/ADBb0uj8B2aZqrGdUvWUiUXAA1ANKZMfDniRs-WUcpEc0blxsZmlwlexguUNR91h1nNXAQOdAShUGINdwxkyREQnHODCxZxZ5DeIwAiXptcNZgjJ1yDGQnG9HdM3EzAltei1j80UYo3NZuELiUfKaUbhd0VZ9uFE-xchuZFPzIwrfEGTufso5NsIAeOuZ6aiLQIhd6AIJl0owFnkUVO1HS3EDfenudnGCEwNUHVbE7-zfqnJJp0da0wPvJLNgVAxOPkjRihzqILS9iBUJg'
    },
    {
      title: 'Estación Tradicional de Marquesitas',
      desc: 'El clásico sabor de Mérida llevado al nivel gourmet. Elaboradas en vivo con queso de bola de marca líder y rellenos premium de primera calidad.',
      badge: '¡Nuevo!',
      badgeColor: 'bg-amber-600 text-white',
      imageUrl: 'https://lh3.googleusercontent.com/aida/ADBb0ujlBLoiLXNIRHnmXCmZ9aJVEWNVQtqNjXsV_LwxBYcrMvNzwIZXpPkLGJMDUHuY2V47kp0XYM0SLaUbtuw9UUWUh_d24uNocqZzO5P15K-SUENcP4nff17Klu3pFmvdgc-pYOFhcml2qBly_Z5orQ4U3-6grBAc73ltFYq22h8ymiSZ-svdAYQPJ4Ac8EYcs19Bh1vSKPkFAhqrf4xu2-CnwiuqU7-DlsfLaAp85odCabXefU570jC8CPw'
    }
  ];

  return (
    <section className="bg-ivory py-20 border-b border-platinum/40" id="galeria">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-gold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              SQUARE EXPERIENCIAS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-soft-black font-semi-bold">
              Añade más Magia a tu Evento
            </h2>
            <div className="w-12 h-0.5 bg-gold" />
          </div>

          <a
            href="#paquetes"
            className="text-xs font-bold uppercase tracking-wider text-gold hover:text-gold-hover transition-colors flex items-center gap-1.5 border-b border-gold/30 pb-0.5"
          >
            Ver cotizador completo
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Dynamic Premium Cards list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-platinum shadow-sm hover:shadow-gold-soft transition-all duration-500 overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden bg-platinum">
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
                
                {/* Visual elegant badge over active card */}
                <span className={`absolute top-4 left-4 ${card.badgeColor} text-[9px] uppercase tracking-widest px-3 py-1 rounded-full font-bold shadow-sm`}>
                  {card.badge}
                </span>
                
                <div className="absolute inset-0 bg-soft-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href="#paquetes"
                    className="bg-white text-soft-black font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-gold hover:text-white"
                  >
                    Cotizar Ahora
                  </a>
                </div>
              </div>

              {/* Text content card bottom */}
              <div className="p-6 text-center flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-bold text-soft-black group-hover:text-gold transition-colors">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs text-soft-black/70 leading-relaxed font-normal">
                    {card.desc}
                  </p>
                </div>
                
                <div className="pt-2 text-[10px] text-gold font-bold uppercase tracking-widest border-t border-platinum/40">
                  Mérida Premium Experiences
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Safety trust seals indicator inside and around add more magic section */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 pt-16 opacity-60 text-xs font-semibold uppercase tracking-widest text-soft-black/70 border-t border-platinum/40 mt-16">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-gold rounded-full" />
            Certificado de Seguridad Sanitaria
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-gold rounded-full" />
            Montadores Uniformados
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-gold rounded-full" />
            Empresa Local en Yucatán
          </div>
        </div>

      </div>
    </section>
  );
}
