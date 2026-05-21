import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info, Plus, Minus, Trash2, HelpCircle, FileText, Sparkles } from 'lucide-react';
import { BUILDER_ITEMS } from '../data';
import { BuilderItem, SelectedItem } from '../types';

interface PartyBuilderProps {
  onOpenBooking: (summary: string, total: number) => void;
}

export default function PartyBuilder({ onOpenBooking }: PartyBuilderProps) {
  // Tabs: Mobiliario, Decoración, Extras
  const [activeCategory, setActiveCategory] = useState<'all' | 'mobiliario' | 'decoracion' | 'extras'>('all');
  
  // Selected state
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [includeIva, setIncludeIva] = useState(false);
  const [shippingFee] = useState(500); // base flete y montaje Mérida

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('rentadora_yoli_selected_items');
    const savedIva = localStorage.getItem('rentadora_yoli_iva_toggle');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Map to ensure items exist under latest data schema
        const validatedItems = parsed.map((itemObj: any) => {
          const freshItem = BUILDER_ITEMS.find(i => i.id === itemObj.item.id);
          return freshItem ? { item: freshItem, quantity: itemObj.quantity } : null;
        }).filter(Boolean);
        
        setSelectedItems(validatedItems);
      } catch (e) {
        console.error("Error restoring selected items", e);
      }
    } else {
      // Intentionally insert a premium sample combo to guide the user on first load!
      // Like Silla Tiffany x20 and Arco de Globos x1
      const defaultChair = BUILDER_ITEMS.find(i => i.id === 'silla_tiffany');
      if (defaultChair) {
        setSelectedItems([{ item: defaultChair, quantity: 20 }]);
      }
    }

    if (savedIva) {
      setIncludeIva(savedIva === 'true');
    }
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('rentadora_yoli_selected_items', JSON.stringify(selectedItems));
    localStorage.setItem('rentadora_yoli_iva_toggle', String(includeIva));
  }, [selectedItems, includeIva]);

  // Is item currently active?
  const isSelected = (itemId: string) => {
    return selectedItems.some(i => i.item.id === itemId);
  };

  const getQuantityOf = (itemId: string) => {
    const found = selectedItems.find(i => i.item.id === itemId);
    return found ? found.quantity : 0;
  };

  // Toggle selection
  const handleToggleItem = (item: BuilderItem) => {
    const found = selectedItems.find(i => i.item.id === item.id);
    if (found) {
      // Remove it
      setSelectedItems(prev => prev.filter(i => i.item.id !== item.id));
    } else {
      // Add with default quantity
      const defaultQty = item.category === 'mobiliario' 
        ? (item.id.includes('mesa') ? 2 : 20) 
        : 1;
      setSelectedItems(prev => [...prev, { item, quantity: defaultQty }]);
    }
  };

  // Adjust Quantity
  const handleUpdateQuantity = (itemId: string, dir: 'inc' | 'dec') => {
    setSelectedItems(prev => prev.map(itemObj => {
      if (itemObj.item.id === itemId) {
        let newQty = itemObj.quantity;
        const min = itemObj.item.minQty || 1;
        const max = itemObj.item.maxQty || 100;
        
        if (dir === 'inc' && newQty < max) {
          newQty += (itemObj.item.category === 'mobiliario' && !itemId.includes('mesa')) ? 5 : 1; 
        } else if (dir === 'dec' && newQty > min) {
          newQty -= (itemObj.item.category === 'mobiliario' && !itemId.includes('mesa')) ? 5 : 1;
          if (newQty < min) newQty = min;
        }
        return { ...itemObj, quantity: newQty };
      }
      return itemObj;
    }));
  };

  // Direct remove
  const handleRemoveItem = (itemId: string) => {
    setSelectedItems(prev => prev.filter(i => i.item.id !== itemId));
  };

  // Calculations
  const calculatedSubtotal = selectedItems.reduce((total, cur) => {
    return total + (cur.item.price * cur.quantity);
  }, 0);

  const calculatedIva = includeIva ? (calculatedSubtotal * 0.16) : 0;
  
  // Total logic: subtotal + flete + iva
  const calculatedTotal = calculatedSubtotal > 0 ? (calculatedSubtotal + shippingFee + calculatedIva) : 0;

  // Generate detailed text summary to convey to BookingModal
  const generateBookingSummary = () => {
    if (selectedItems.length === 0) return 'Sin productos seleccionados.';
    return selectedItems.map(si => `${si.item.name} (x${si.quantity})`).join(', ');
  };

  const handleBookingRequest = () => {
    onOpenBooking(generateBookingSummary(), calculatedTotal);
  };

  // Categories helper to map headings
  const categoriesList = [
    { label: 'Todos los Sets', value: 'all' },
    { label: '1. Mobiliario Infantil', value: 'mobiliario' },
    { label: '2. Decoración Boutique', value: 'decoracion' },
    { label: '3. Extras de Ensueño', value: 'extras' },
  ];

  const filteredItems = activeCategory === 'all' 
    ? BUILDER_ITEMS
    : BUILDER_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section className="bg-[#F6F1EA] py-16 md:py-24 border-b border-platinum" id="paquetes">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-gold/10 px-3.5 py-1 rounded-full text-gold text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 fill-gold/10" />
            COTIZADOR INTERACTIVO 2026
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-soft-black font-semi-bold">
            Construye tu Experiencia a la Medida
          </h2>
          <p className="font-sans text-xs text-soft-black/70 max-w-xl mx-auto leading-relaxed">
            Personaliza el mobiliario y la ambientación artística para tu festejo. Visualiza desgloses detallados de flete, montaje e impuestos con actualización instantánea.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categoriesList.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-gold text-white font-bold shadow-md shadow-gold/20'
                    : 'bg-white text-soft-black/80 hover:bg-white/85 border border-platinum/40'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Builder Interface Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main items cards block (Col-span 8) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => {
                  const active = isSelected(item.id);
                  const quantity = getQuantityOf(item.id);

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      key={item.id}
                      onClick={() => !active && handleToggleItem(item)} // click selects only if not active, or click anywhere inside to select
                      className={`relative flex flex-col justify-between bg-white rounded-3xl overflow-hidden border transition-all duration-300 p-5 ${
                        active
                          ? 'border-gold shadow-gold-soft ring-1 ring-gold/40'
                          : 'border-platinum hover:border-gold/30 hover:shadow-md cursor-pointer'
                      }`}
                    >
                      {/* Check badge overlay */}
                      {active && (
                        <div className="absolute top-4 right-4 bg-gold text-white p-1 rounded-full shadow-sm z-10 animate-scale-up">
                          <Check className="w-3.5 h-3.5 stroke-[3px]" />
                        </div>
                      )}

                      {/* Header containing name and icon or tiny category tag */}
                      <div className="space-y-4">
                        {item.imageUrl ? (
                          <div className="w-full h-44 rounded-2xl overflow-hidden bg-platinum relative">
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                            />
                            <div className="absolute top-3 left-3 bg-[#FCFAF7]/90 px-2.5 py-1 rounded-md text-[9px] uppercase tracking-wider font-bold text-gold">
                              {item.category}
                            </div>
                          </div>
                        ) : (
                          // Non-image card decoration (e.g. Chairs)
                          <div className="w-full h-24 bg-gradient-to-br from-gold/5 to-gold/15 rounded-2xl flex items-center justify-center border border-gold/10 relative">
                            <div className="absolute top-3 left-3 bg-[#FCFAF7]/90 px-2.5 py-1 rounded-md text-[9px] uppercase tracking-wider font-bold text-gold">
                              {item.category}
                            </div>
                            {/* Visual Chair decoration */}
                            <span className="text-gold text-sm font-semibold opacity-80 uppercase tracking-widest font-serif italic text-center px-4">
                              Reserva {item.name}
                            </span>
                          </div>
                        )}

                        <div className="space-y-1.5 pt-1">
                          <h3 className="font-serif text-lg font-bold text-soft-black text-left flex items-center justify-between">
                            {item.name}
                          </h3>
                          <p className="font-sans text-xs text-soft-black/65 text-left leading-relaxed font-normal min-h-[2.5rem]">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {/* Pricing and selection row */}
                      <div className="flex items-center justify-between border-t border-platinum/40 pt-4 mt-4">
                        <div>
                          <p className="text-[10px] text-soft-black/50 uppercase tracking-widest font-semibold">Precio Base</p>
                          <p className="font-serif font-bold text-base text-gold">
                            ${item.price} MXN
                            <span className="text-[11px] font-sans font-normal text-soft-black/60"> / {item.id.includes('mesa') ? 'unidad' : 'silla'}</span>
                          </p>
                        </div>

                        {active ? (
                          // Active count controls
                          <div className="flex items-center gap-1 bg-[#F6F1EA] p-1 rounded-full border border-platinum">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleUpdateQuantity(item.id, 'dec');
                              }}
                              className="w-7 h-7 bg-white text-soft-black hover:text-gold hover:shadow-sm rounded-full flex items-center justify-center transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-bold text-soft-black">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleUpdateQuantity(item.id, 'inc');
                              }}
                              className="w-7 h-7 bg-white text-soft-black hover:text-gold hover:shadow-sm rounded-full flex items-center justify-center transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          // Non-active trigger button
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleItem(item);
                            }}
                            className="bg-soft-black text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gold transition-colors shadow-sm"
                          >
                            Añadir Set
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Sticky quote checkout panel (Col-span 4) */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-platinum/50 shadow-gold-soft flex flex-col justify-between min-h-[500px]">
              
              <div>
                <div className="flex items-center justify-between border-b border-platinum pb-4 mb-5">
                  <h3 className="font-serif text-xl font-bold text-soft-black flex items-center gap-2">
                    <FileText className="w-5 h-5 text-gold" />
                    Tu Presupuesto
                  </h3>
                  <div className="bg-gold/10 px-2.5 py-0.5 rounded text-[10px] font-bold text-gold uppercase tracking-widest">
                    MÉRIDA
                  </div>
                </div>

                {/* Selected parts listing */}
                {selectedItems.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <div className="w-12 h-12 bg-platinum/30 rounded-full flex items-center justify-center mx-auto text-soft-black/40">
                      <HelpCircle className="w-6 h-6 animate-pulse" />
                    </div>
                    <p className="text-xs text-soft-black/60 italic px-4 font-normal">
                      No has sumado ningún set. Haz clic en las tarjetas de la izquierda para incluirlas en la cotización.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                    {selectedItems.map((si) => (
                      <div key={si.item.id} className="flex items-center justify-between text-xs text-soft-black border-b border-platinum/30 pb-2">
                        <div className="space-y-0.5 max-w-[65%] text-left">
                          <p className="font-bold text-soft-black truncate">{si.item.name}</p>
                          <p className="text-[10px] text-soft-black/50 font-normal">
                            {si.quantity} {si.item.unitLabel || 'unidades'} x ${si.item.price}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-soft-black">
                            ${(si.item.price * si.quantity).toLocaleString()}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(si.item.id)}
                            className="text-red-500 hover:bg-red-50 p-1 rounded-md transition-colors"
                            aria-label="Remover artículo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Total calculations */}
              <div className="pt-6 border-t border-platinum space-y-4">
                
                {/* Delivery and service note info */}
                {calculatedSubtotal > 0 && (
                  <div className="bg-[#F6F1EA] p-3 rounded-2xl text-[10px] text-soft-black/70 space-y-1.5 leading-normal">
                    <div className="flex items-center gap-1.5 font-bold text-gold uppercase tracking-wider text-[11px]">
                      <Info className="w-3.5 h-3.5" />
                      Logística Incluida
                    </div>
                    <p className="font-normal text-left">
                      Incluida transportación, montaje, alineamiento de mobiliario e higienización profesional en locaciones de Mérida.
                    </p>
                  </div>
                )}

                {/* Subtotal, flete, optional IVA */}
                <div className="text-xs text-soft-black space-y-2 font-medium">
                  <div className="flex justify-between items-center text-soft-black/70 font-normal">
                    <span>Mobiliario e Infraestructura:</span>
                    <span>${calculatedSubtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>

                  {calculatedSubtotal > 0 && (
                    <div className="flex justify-between items-center text-soft-black/70 font-normal">
                      <span>Montaje y Flete Mínimo Mérida:</span>
                      <span>+ ${shippingFee.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                  )}

                  {/* Optional IVA Checkbox toggler */}
                  {calculatedSubtotal > 0 && (
                    <div className="flex items-center justify-between py-1.5 border-y border-platinum/40">
                      <label htmlFor="iva-toggler" className="flex items-center gap-2 cursor-pointer select-none text-soft-black/70 font-normal">
                        <input
                          id="iva-toggler"
                          type="checkbox"
                          checked={includeIva}
                          onChange={(e) => setIncludeIva(e.target.checked)}
                          className="w-4 h-4 rounded border-platinum text-gold focus:ring-gold focus:ring-1"
                        />
                        <span>Desglosar IVA (+16%)</span>
                      </label>
                      {includeIva && (
                        <span className="font-semibold text-soft-black/80">
                          + ${calculatedIva.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Grand Total banner representation */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-soft-black/50 uppercase tracking-widest font-bold">Total Estimado</p>
                      <p className="text-[9px] text-soft-black/40 italic font-normal">*Sujeto a disponibilidad del calendario</p>
                    </div>
                    <div className="text-right">
                      <span className="font-serif font-black text-2xl text-soft-black">
                        ${calculatedTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                      </span>
                      <span className="text-[9px] font-sans font-bold text-soft-black/50 ml-1 block">MXN Moneda Nacional</span>
                    </div>
                  </div>

                  <button
                    disabled={selectedItems.length === 0}
                    onClick={handleBookingRequest}
                    className="w-full bg-gold hover:bg-gold-hover disabled:bg-platinum disabled:cursor-not-allowed text-white font-sans text-xs font-bold uppercase tracking-widest py-4.5 rounded-full shadow-lg shadow-gold/15 transition-all text-center flex items-center justify-center gap-2"
                  >
                    Solicitar Disponibilidad
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
