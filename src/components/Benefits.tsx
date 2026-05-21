import { motion } from 'motion/react';
import { Palette, ShieldAlert, HeartHandshake } from 'lucide-react';

export default function Benefits() {
  const benefitCards = [
    {
      title: 'Diseño a su medida',
      desc: 'Conceptos visuales únicos que reflejan la personalidad de tu pequeño, creados con mobiliario de tendencia internacional.',
      icon: <Palette className="w-6 h-6 text-gold" />,
      tag: 'Bespoke Art'
    },
    {
      title: 'Seguridad garantizada',
      desc: 'Mobiliario certificado, estructuralmente seguro y desinfección profunda no tóxica en cada entrega para tu tranquilidad.',
      icon: <ShieldAlert className="w-6 h-6 text-gold" />,
      tag: 'Cuidado Total'
    },
    {
      title: 'Diversión sin límites',
      desc: 'Experiencias de juego interactivas con animadores, carritos vintage de golosinas y estaciones de marquesitas yucatecas.',
      icon: <HeartHandshake className="w-6 h-6 text-gold" />,
      tag: 'Atención Guante Blanco'
    }
  ];

  return (
    <section className="bg-ivory py-20 border-y border-platinum/50 relative overflow-hidden" id="comofunciona">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content section */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-gold">EL SELLO ATELIER YOLI</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-soft-black font-semi-bold">
            ¿Por qué elegir nuestra experiencia boutique?
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-2" />
          <p className="font-sans text-sm text-soft-black/70 leading-relaxed font-normal">
            Nos enfocamos en la seguridad absoluta, el confort estético de tus invitados infantiles y en dotar de un aura premium a cada rincón de Mérida.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {benefitCards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-white/65 p-8 rounded-3xl border border-platinum/30 hover:border-gold/20 flex flex-col items-center text-center gap-5 transition-all duration-300 shadow-sm hover:shadow-[0_15px_35px_-12px_rgba(200,162,58,0.1)] hover:-translate-y-1 group"
            >
              {/* Gold rounded circle for icons */}
              <div className="w-14 h-14 bg-gradient-to-br from-gold/15 to-gold/5 rounded-2xl flex items-center justify-center border border-gold/10 group-hover:scale-105 transition-transform duration-300">
                {card.icon}
              </div>
              
              <div className="space-y-2">
                <span className="text-[9px] uppercase tracking-wider font-bold text-gold opacity-80">{card.tag}</span>
                <h3 className="font-serif text-xl font-bold text-soft-black group-hover:text-gold transition-colors">{card.title}</h3>
                <p className="font-sans text-xs text-soft-black/70 leading-relaxed font-normal">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
