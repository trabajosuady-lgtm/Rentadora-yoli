import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Calendar as CalIcon, Clock, User, Mail, Phone, Cake, MessageSquare, Check, Sparkles } from 'lucide-react';
import { AVAILABLE_HOURS } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedItemsSummary?: string;
  selectedTotal?: number;
}

export default function BookingModal({
  isOpen,
  onClose,
  preSelectedItemsSummary,
  selectedTotal
}: BookingModalProps) {
  // Lock body scroll of the app when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Calendar State
  const [currentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(5); // May is 4, June is 5 (0-indexed but let's just make it 5 for June 2026)
  const [selectedDay, setSelectedDay] = useState<number | null>(25); // default starting day selection
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('04:00 PM');
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Cumpleaños Infantil');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Months labels
  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  // Days in month calculation (June 2026)
  // June 1, 2026 is a Monday (let's check standard weekday layout).
  // Yes! June 2026 starts on Monday (1). It has 30 days.
  const daysInJune = 30;
  const juneStartOffset = 1; // 0 = Sunday, 1 = Monday

  const handleNextMonth = () => {
    if (currentMonth < 11) {
      setCurrentMonth(prev => prev + 1);
      setSelectedDay(null);
    }
  };

  const handlePrevMonth = () => {
    if (currentMonth > 0) {
      setCurrentMonth(prev => prev - 1);
      setSelectedDay(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setValidationError('Por favor, ingresa tu nombre completo.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setValidationError('Por favor, ingresa un correo electrónico válido.');
      return;
    }
    if (!phone.trim() || phone.length < 8) {
      setValidationError('Por favor, ingresa un número de WhatsApp de al menos 8 dígitos.');
      return;
    }
    if (!selectedDay) {
      setValidationError('Por favor, selecciona un día disponible en el calendario.');
      return;
    }

    setValidationError('');
    setSubmitted(true);

    // Save to localStorage simulated confirmation
    const bookingDetails = {
      name,
      email,
      phone,
      date: `${selectedDay} de ${monthNames[currentMonth]} del ${currentYear}`,
      timeSlot: selectedTimeSlot,
      eventType,
      notes,
      total: selectedTotal || 0,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('rentadora_yoli_last_booking', JSON.stringify(bookingDetails));
  };

  const resetModal = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setSelectedDay(25);
    setSelectedTimeSlot('04:00 PM');
    setValidationError('');
    onClose();
  };

  // Helper arrays for generating calendar cells
  const getDaysArray = () => {
    const arr = [];
    // padding for offsets
    for (let i = 0; i < juneStartOffset; i++) {
      arr.push(null);
    }
    for (let d = 1; d <= daysInJune; d++) {
      arr.push(d);
    }
    return arr;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-soft-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-5xl bg-ivory rounded-3xl overflow-hidden shadow-2xl border border-gold/10 z-10 grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
          >
            {/* Direct Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-soft-black hover:text-gold hover:bg-gold/10 p-2 rounded-full transition-colors z-20"
              aria-label="Cerrar modal"
            >
              <X className="w-6 h-6" />
            </button>

            {!submitted ? (
              <>
                {/* Left side: Guide / Banner */}
                <div className="md:col-span-5 bg-gradient-to-br from-gold/10 via-platinum to-beige-bg p-8 flex flex-col justify-between border-r border-[#EFECE6] overflow-y-auto">
                  <div className="space-y-6 pt-4">
                    <div className="inline-flex items-center gap-1.5 bg-gold/10 px-3 py-1 rounded-full text-gold text-xs font-semibold tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 fill-gold/20" />
                      EVENTOS ATELIER
                    </div>
                    <div>
                      <h3 className="text-3xl font-serif text-soft-black leading-tight">
                        Agenda tu Consultoría
                      </h3>
                      <p className="text-sm text-soft-black/70 mt-3 font-normal leading-relaxed">
                        Estás a un paso de diseñar el evento boutique perfecto. Coordinaremos los montajes, paletas cromáticas y responderemos todas tus dudas técnicas sin costo.
                      </p>
                    </div>

                    <div className="space-y-4 border-t border-gold/10 pt-4">
                      <div className="flex items-start gap-3">
                        <div className="mt-1 bg-gold/10 text-gold p-1.5 rounded-lg">
                          <Clock className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-soft-black">Duración de la reunión</p>
                          <p className="text-sm text-soft-black/80 font-medium">15 min vía Zoom / Meet o llamada</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="mt-1 bg-gold/10 text-gold p-1.5 rounded-lg">
                          <CalIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-soft-black">Zona Horaria</p>
                          <p className="text-sm text-soft-black/80 font-medium">Mérida, Yucatán (GMT -6)</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Summary of Budget Builder if available */}
                  {(preSelectedItemsSummary || (selectedTotal && selectedTotal > 0)) ? (
                    <div className="mt-8 bg-white/70 p-4 border border-gold/15 rounded-2xl space-y-2 text-xs">
                      <p className="font-bold text-soft-black text-xs uppercase tracking-wider text-gold">Tu Presupuesto Estimado</p>
                      {preSelectedItemsSummary && (
                        <p className="text-soft-black/70 italic line-clamp-2">📦 {preSelectedItemsSummary}</p>
                      )}
                      {selectedTotal && (
                        <div className="flex justify-between items-center pt-2 border-t border-soft-black/5">
                          <span className="font-semibold text-soft-black">Total Estimado (C/ flete):</span>
                          <span className="font-serif font-bold text-sm text-gold">
                            ${selectedTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="mt-8 bg-gold/5 p-4 rounded-xl border border-gold/10 text-[11px] text-soft-black/60 italic">
                      💡 Tip: Puedes construir primero tu cotización interactiva en el panel inferior y guardarla automáticamente.
                    </div>
                  )}

                  <div className="pt-6 text-[11px] text-soft-black/50 border-t border-gold/5">
                    © Rentadora Yoli S.A. de C.V. — Mérida, Yucatán.
                  </div>
                </div>

                {/* Right side: Interactive Calendar & Inputs Form */}
                <form
                  onSubmit={handleSubmit}
                  className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between h-full overflow-y-auto space-y-6"
                >
                  <div className="space-y-6">
                    {validationError && (
                      <div className="bg-red-50 text-red-600 border border-red-200 rounded-xl p-3 text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-red-600 rounded-full flex-shrink-0 animate-ping" />
                        <span>{validationError}</span>
                      </div>
                    )}

                    {/* Step 1: Date & Time Selector */}
                    <div>
                      <h4 className="text-sm font-bold text-gold uppercase tracking-widest mb-3 flex items-center gap-2">
                        <span>1. Selecciona Fecha y Hora</span>
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 items-start border border-[#EFECE6] rounded-2xl shadow-sm">
                        {/* Custom Calendar Inline Picker */}
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-xs px-1 font-bold">
                            <span className="text-soft-black">{monthNames[currentMonth]} {currentYear}</span>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={handlePrevMonth}
                                disabled={currentMonth <= 5} // Limit to June/July 2026
                                className="p-1 rounded-md text-soft-black hover:bg-beige-bg disabled:opacity-30"
                              >
                                &lt;
                              </button>
                              <button
                                type="button"
                                onClick={handleNextMonth}
                                disabled={currentMonth >= 6} // Let's allow only June (5) and July (6) of 2026
                                className="p-1 rounded-md text-soft-black hover:bg-beige-bg disabled:opacity-30"
                              >
                                &gt;
                              </button>
                            </div>
                          </div>

                          {/* Day Grid */}
                          <div className="grid grid-cols-7 gap-1 text-[11px] text-center">
                            {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((dayTag, idx) => (
                              <span key={idx} className="font-semibold text-soft-black/40 py-1">{dayTag}</span>
                            ))}
                            {getDaysArray().map((dayNum, idx) => {
                              if (dayNum === null) return <span key={`empty-${idx}`} />;
                              
                              // Check if day is weekend (simulating booking availability)
                              // June 2026 starts on Monday. Friday, Saturday, Sunday are premium slots.
                              const dayOfWeek = (dayNum + juneStartOffset - 1) % 7;
                              const isWeekend = dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6;
                              const isSelected = selectedDay === dayNum;

                              return (
                                <button
                                  key={`day-${dayNum}`}
                                  type="button"
                                  onClick={() => setSelectedDay(dayNum)}
                                  className={`py-1.5 px-1 font-medium rounded-lg transition-all ${
                                    isSelected
                                      ? 'bg-gold text-white font-bold scale-105 shadow-md shadow-gold/20'
                                      : isWeekend
                                      ? 'text-gold bg-gold/5 font-semibold hover:bg-gold/15'
                                      : 'text-soft-black/80 hover:bg-[#F6F1EA]'
                                  }`}
                                >
                                  {dayNum}
                                </button>
                              );
                            })}
                          </div>
                          <p className="text-[10px] text-soft-black/50 text-center font-normal">
                            *Días dorados disponibles en fin de semana.
                          </p>
                        </div>

                        {/* Custom Time Slot Selector */}
                        <div className="space-y-3 pt-2 sm:pt-0 sm:pl-3 border-t sm:border-t-0 sm:border-l border-platinum">
                          <p className="text-xs font-bold text-soft-black mb-2 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-gold" />
                            Horarios Libres:
                          </p>
                          <div className="grid grid-cols-2 gap-2 h-[150px] overflow-y-auto pr-1">
                            {AVAILABLE_HOURS.map((hour) => {
                              const isSelectedHour = selectedTimeSlot === hour;
                              return (
                                <button
                                  key={hour}
                                  type="button"
                                  onClick={() => setSelectedTimeSlot(hour)}
                                  className={`py-2 px-1 text-center rounded-xl text-xs font-semibold transition-all ${
                                    isSelectedHour
                                      ? 'bg-soft-black text-[#F6F1EA]'
                                      : 'bg-[#F6F1EA] text-soft-black hover:bg-[#EFECE6]'
                                  }`}
                                >
                                  {hour}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Step 2: Information form */}
                    <div>
                      <h4 className="text-sm font-bold text-gold uppercase tracking-widest mb-3">
                        2. Datos del Evento
                      </h4>

                      <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {/* Name Input */}
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-soft-black/40">
                              <User className="w-4 h-4" />
                            </span>
                            <input
                              type="text"
                              required
                              placeholder="Nombre Completo"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full bg-white text-soft-black placeholder-soft-black/40 text-xs px-4 py-3 pl-10 rounded-xl border border-platinum focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-colors font-medium"
                            />
                          </div>

                          {/* Email Input */}
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-soft-black/40">
                              <Mail className="w-4 h-4" />
                            </span>
                            <input
                              type="email"
                              required
                              placeholder="Correo Electrónico"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full bg-white text-soft-black placeholder-soft-black/40 text-xs px-4 py-3 pl-10 rounded-xl border border-platinum focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-colors font-medium"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {/* WhatsApp Phone */}
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-soft-black/40">
                              <Phone className="w-4 h-4" />
                            </span>
                            <input
                              type="tel"
                              required
                              placeholder="WhatsApp (ej. 999 123 4567)"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full bg-white text-soft-black placeholder-soft-black/40 text-xs px-4 py-3 pl-10 rounded-xl border border-platinum focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-colors font-medium"
                            />
                          </div>

                          {/* Event Type Select */}
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-soft-black/40">
                              <Cake className="w-4 h-4" />
                            </span>
                            <select
                              value={eventType}
                              onChange={(e) => setEventType(e.target.value)}
                              className="w-full bg-white text-soft-black text-xs px-4 py-3 pl-10 rounded-xl border border-platinum focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-all font-medium appearance-none"
                            >
                              <option value="Cumpleaños Infantil">Cumpleaños Infantil</option>
                              <option value="Bautizo / Primera Comunión">Bautizo / Comunión</option>
                              <option value="Baby Shower / Revelación">Baby Shower / Revelación</option>
                              <option value="Sesión de Fotos Boutique">Sesión de Fotos Boutique</option>
                              <option value="Festividad Escolar / Otro">Festividad Especial</option>
                            </select>
                          </div>
                        </div>

                        {/* Extra Notes */}
                        <div className="relative">
                          <span className="absolute top-3 left-3.5 text-soft-black/40">
                            <MessageSquare className="w-4 h-4" />
                          </span>
                          <textarea
                            rows={2}
                            placeholder="Especificaciones o temáticas especiales del montaje (ej. Globos pastel, sillas doradas)..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full bg-white text-soft-black placeholder-soft-black/40 text-xs px-4 py-3 pl-10 rounded-xl border border-platinum focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-colors font-medium"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Submission and summary buttons */}
                  <div className="pt-4 border-t border-platinum flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-[10px] text-soft-black/60 text-center sm:text-left leading-relaxed">
                      Al agendar se reservará temporalmente tu lugar en nuestra agenda en Mérida. El equipo de Rentadora Yoli se pondrá en contacto contigo vía WhatsApp para formalizar.
                    </p>
                    <button
                      type="submit"
                      className="w-full sm:w-auto bg-gold hover:bg-gold-hover text-white font-bold text-xs px-8 py-3.5 rounded-full transition-all shadow-md shadow-gold/20 flex items-center justify-center gap-2 flex-shrink-0"
                    >
                      Confirmar Consulta Mágica MÉRIDA
                    </button>
                  </div>
                </form>
              </>
            ) : (
              // Success confirmation state
              <div className="col-span-12 p-8 md:p-16 flex flex-col items-center justify-center text-center space-y-6">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', delay: 0.1 }}
                  className="w-20 h-20 bg-gold/10 text-gold rounded-full flex items-center justify-center shadow-lg"
                >
                  <Check className="w-10 h-10" />
                </motion.div>

                <div className="space-y-2 max-w-lg">
                  <h3 className="text-3xl font-serif text-soft-black">¡Espacio Reservado con Éxito!</h3>
                  <p className="text-base text-gold font-bold italic font-serif-elegant">
                    Hola {name}, tu cita especial se ha guardado en el Atelier de Yoli.
                  </p>
                  <p className="text-sm text-soft-black/70 leading-relaxed font-normal">
                    Hemos reservado el día <span className="font-bold text-soft-black">{selectedDay} de {monthNames[currentMonth]} del 2026</span> a las <span className="font-bold text-soft-black">{selectedTimeSlot}</span> para realizar tu consulta de ambientación personalizada. Un diseñador senior se unirá a la videollamada para maquetar tu presupuesto.
                  </p>
                </div>

                <div className="bg-platinum/40 px-6 py-4 rounded-2xl max-w-md w-full text-xs text-left space-y-2 border border-platinum">
                  <p className="font-bold text-soft-black text-center uppercase tracking-widest text-[#C8A23A] mb-2">Resumen de Reserva</p>
                  <p><span className="font-semibold text-soft-black">Cliente:</span> {name}</p>
                  <p><span className="font-semibold text-soft-black">Celular WhatsApp:</span> {phone}</p>
                  <p><span className="font-semibold text-soft-black">Tipo de Evento:</span> {eventType}</p>
                  <p><span className="font-semibold text-soft-black">Ubicación Coordinada:</span> Mérida, Yucatán, MX</p>
                  {selectedTotal ? (
                    <p className="pt-2 border-t border-platinum"><span className="font-semibold text-soft-black">Total Estimado de Cotización:</span> <span className="font-bold font-serif-elegant text-gold">${selectedTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN</span></p>
                  ) : null}
                </div>

                <p className="text-xs text-soft-black/50 max-w-sm">
                  Te hemos enviado detalles a <span className="font-medium text-soft-black">{email}</span>. Cualquier ajuste o duda rápida, escríbenos a nuestro canal directo de atención.
                </p>

                <button
                  onClick={resetModal}
                  className="bg-soft-black text-ivory hover:bg-gold hover:text-white font-bold text-xs px-8 py-3.5 rounded-full transition-all"
                >
                  Entendido, Volver a la Galería
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
