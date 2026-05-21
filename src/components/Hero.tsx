import { motion } from 'motion/react';
import { Sparkles, Armchair, ShieldCheck, Clock8, Play } from 'lucide-react';

interface HeroProps {
  onStartBuilder: () => void;
}

export default function Hero({ onStartBuilder }: HeroProps) {
  return (
    <header className="relative w-full overflow-hidden bg-gradient-to-b from-ivory to-beige-bg pt-28 pb-16 md:py-24">
      {/* Absolute decor circles */}
      <div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] bg-gold/5 rounded-full blur-[60px]" />
      <div className="absolute bottom-[10%] left-[-5%] w-[300px] h-[300px] bg-gold/5 rounded-full blur-[40px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Block -> Texts & Highlights */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gold/10 px-4 py-1.5 rounded-full text-gold text-xs font-bold uppercase tracking-widest border border-gold/15"
            >
              <Sparkles className="w-3.5 h-3.5 fill-gold/20 text-gold" />
              <span>Premium Boutique Experiences</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-soft-black leading-[1.10] tracking-tight text-left"
            >
              Crea el mundo de <span className="text-gold italic font-medium">ensueño</span> que tu hijo siempre imaginó
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-sm sm:text-base text-soft-black/80 max-w-xl text-left leading-relaxed font-normal"
            >
              Mobiliario infantil premium y servicios de alegría en Mérida. Transformamos espacios ordinarios en celebraciones extraordinarias con diseño curado, cuidado y una atención mágica al detalle.
            </motion.p>

            {/* CTA action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2"
            >
              <button
                onClick={onStartBuilder}
                className="bg-gold hover:bg-gold-hover text-white font-sans text-sm font-bold uppercase tracking-widest px-8 py-4.5 rounded-full transition-all duration-300 shadow-lg shadow-gold/20 hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5 text-center flex items-center justify-center gap-2 select-none"
              >
                ¡Arma tu paquete mágico!
              </button>

              <a
                href="#galeria"
                className="group flex items-center justify-center gap-3 text-soft-black font-semibold text-xs uppercase tracking-widest hover:text-gold transition-colors py-3 px-6 rounded-full border border-platinum hover:border-gold/30"
              >
                <span className="w-6 h-6 bg-white border border-platinum rounded-full flex items-center justify-center group-hover:bg-gold/10 group-hover:border-gold/30 transition-transform group-hover:scale-105">
                  <Play className="w-2.5 h-2.5 text-gold fill-gold" />
                </span>
                Ver Sets
              </a>
            </motion.div>

            {/* Features list */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-3 gap-3 w-full border-t border-platinum/60 pt-8 mt-4"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 text-center sm:text-left">
                <div className="bg-gold/10 text-gold p-1.5 rounded-full">
                  <Armchair className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-soft-black leading-tight">Montaje</p>
                  <p className="text-[10px] text-soft-black/60 font-medium">Incluido Mérida</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 text-center sm:text-left">
                <div className="bg-gold/10 text-gold p-1.5 rounded-full">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-soft-black leading-tight">Higienizado</p>
                  <p className="text-[10px] text-soft-black/60 font-medium">Desinfección UV</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 text-center sm:text-left">
                <div className="bg-gold/10 text-gold p-1.5 rounded-full">
                  <Clock8 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-soft-black leading-tight">Puntualidad</p>
                  <p className="text-[10px] text-soft-black/60 font-medium">Coordinación Total</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Block -> Image Panel */}
          <div className="lg:col-span-5 w-full relative">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-2xl shadow-gold/10 border border-gold/10 bg-platinum/40 group overflow-hidden"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7ETeYaBDPcAoQ3zhz1hf6rIf4pA6IXlOPwZSTtBlgZG8283VvLzUrHcPSlQzwImYGZrmufyFos3NuvTcUbcBx7WBxrRfRG3YFvvLoaaHqBIAoCrgiy8q0XzNa5GqqlWlm9myhv8-kmaVJr8avySNb_wy3dCyczxR5w67KokYOBCEwfMuYgrnwz29rllJIQyOLw5-mSBKEnMXnN6NV9Ew5Rd4NWW9Z593p3sD1EnppsZPnx7Vguh0-XdbrdPjTxcREx72BKpZA00o"
                alt="Diseño de fiestas infantiles premium Rentadora Yoli"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              />
              
              {/* Blur backdrops with subtle texts */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-soft-black/70 via-soft-black/20 to-transparent p-6 flex items-end justify-between text-white">
                <div className="space-y-1">
                  <p className="font-serif italic text-base font-bold">Mesa de Honor Tiffany</p>
                  <p className="text-[10px] font-medium opacity-85 tracking-widest uppercase">Set Completo - Mérida, Yucatán</p>
                </div>
                <div className="bg-ivory text-gold font-bold text-xs uppercase px-3 py-1 rounded-full">
                  Exclusivo
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </header>
  );
}
