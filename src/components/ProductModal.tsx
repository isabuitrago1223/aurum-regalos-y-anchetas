import { useState } from 'react';
import { X, Calendar, ShoppingBag, CheckCircle2, Send, CreditCard, ShoppingCart, ArrowLeft } from 'lucide-react';
import { Product } from '../types.ts';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  if (!product) return null;

  const [addedFeedback, setAddedFeedback] = useState(false);

  const colors = [
    { name: 'Rosa Pastel', hex: '#FBCFE8' },
    { name: 'Oro Aurum', hex: '#F59E0B' },
    { name: 'Blanco Puro', hex: '#FFFFFF' },
    { name: 'Azul Celeste', hex: '#BAE6FD' },
    { name: 'Lavanda', hex: '#E9D5FF' }
  ];

  const [selectedColor, setSelectedColor] = useState(colors[0].name);

  // Convert category display label
  const categoryLabels = {
    anchetas: 'Ancheta de Regalo Exclusiva',
    desayunos: 'Desayuno Sorpresa de Lujo',
    decoraciones: 'Decoración y Diseño de Evento'
  };

  // Format COP currency
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  // Build simulated WhatsApp checkout order text
  const getWhatsAppLink = () => {
    const text = encodeURIComponent(
      `¡Hola Aurum! Me gustaría solicitar información para adquirir el producto: "${product.name}" (${categoryLabels[product.category] || product.category}) en color: ${selectedColor}, con un valor de ${formatPrice(product.price)}. ¿Cuál es el proceso para coordinar la entrega y detalles personalizados?`
    );
    return `https://wa.me/573193814755?text=${text}`;
  };

  return (
    <div 
      id="product-modal-backdrop"
      className="fixed inset-0 bg-neutral-950/75 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        id="product-modal-content"
        className="relative bg-white border border-pink-100 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Back Button */}
        <button
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-4 left-4 bg-white/95 border border-pink-100/80 text-pink-600 hover:text-pink-700 p-1.5 px-3 rounded-full hover:bg-pink-50 transition-all z-20 cursor-pointer flex items-center gap-1 text-[10px] font-bold font-cinzel tracking-wider shadow-2xs"
          aria-label="Volver al catálogo"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver</span>
        </button>

        {/* Left column: Image showcase */}
        <div className="w-full md:w-1/2 h-64 md:h-[420px] relative bg-pink-50">
          <img 
            src={product.image} 
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pink-900/30 via-transparent to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4">
            <span className="text-[9px] font-cinzel tracking-widest bg-pink-600 text-white px-2.5 py-0.5 font-bold rounded-full uppercase">
              {product.category}
            </span>
          </div>
        </div>

        {/* Right column: Details and Order Flow */}
        <div className="w-full md:w-1/2 p-5 md:p-6 flex flex-col justify-between space-y-4 bg-white">
          <div className="space-y-3.5">
            <div>
              <p className="text-pink-500 font-cinzel text-[9px] tracking-[0.25em] font-bold uppercase">
                {categoryLabels[product.category] || 'Catálogo Aurum'}
              </p>
              <h3 className="font-cinzel text-lg sm:text-xl font-bold text-slate-800 tracking-wide mt-0.5">
                {product.name}
              </h3>
            </div>

            {/* Price display */}
            <div className="bg-pink-50/50 p-3 rounded-xl border border-pink-100/60 flex items-center justify-between">
              <div>
                <p className="text-[8px] tracking-widest text-pink-400 uppercase font-bold">Precio Exclusivo</p>
                <p className="text-pink-600 font-serif text-xl font-bold mt-0.5 tracking-wider">
                  {formatPrice(product.price)}
                </p>
              </div>
              <div className="text-[9px] text-right text-slate-500 space-y-0.5 font-inter">
                <span className="flex items-center gap-1 justify-end">
                  <CheckCircle2 className="w-3 h-3 text-pink-500" /> IVA Incluido
                </span>
                <span className="flex items-center gap-1 justify-end">
                  <CreditCard className="w-3 h-3 text-pink-500" /> Todos los medios
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <h5 className="text-[9px] font-bold tracking-widest text-pink-400 uppercase">Descripción</h5>
              <p className="text-xs text-slate-600 font-light leading-relaxed font-inter">
                {product.description}
              </p>
            </div>

            {/* Features list */}
            <div className="space-y-1 pt-0.5">
              <h5 className="text-[9px] font-bold tracking-widest text-pink-400 uppercase">Garantías Aurum</h5>
              <ul className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-500 font-inter">
                <li className="flex items-center gap-1.5">
                  <span className="w-1 h-1 bg-pink-400 rounded-full"></span>
                  Garantía de Frescura 100%
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1 h-1 bg-pink-400 rounded-full"></span>
                  Entrega Premium Programada
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1 h-1 bg-pink-400 rounded-full"></span>
                  Empaque y Tarjeta Personalizada
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1 h-1 bg-pink-400 rounded-full"></span>
                  Atención Exclusiva 24/7
                </li>
              </ul>
            </div>

            {/* Availability & Color Selection */}
            <div className="grid grid-cols-2 gap-3 py-2 px-3 bg-pink-50/20 border border-pink-100/30 rounded-xl mt-1">
              <div>
                <p className="text-[8px] tracking-widest text-pink-400 uppercase font-bold mb-1">Unidades Disponibles</p>
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-[11px] font-bold text-slate-700 font-mono">
                    {((product.id * 3) % 6) + 4} unidades
                  </span>
                </div>
              </div>
              <div>
                <p className="text-[8px] tracking-widest text-pink-400 uppercase font-bold mb-1">Color que desee</p>
                <div className="flex items-center gap-1">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-4 h-4 rounded-full border transition-all cursor-pointer ${
                        selectedColor === color.name 
                          ? 'border-pink-600 scale-120 ring-1 ring-pink-300' 
                          : 'border-slate-200 hover:scale-110'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={`Color: ${color.name}`}
                    />
                  ))}
                  <span className="text-[9px] text-slate-600 font-light truncate ml-1 font-inter max-w-[50px]">
                    {selectedColor}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout & Call to action */}
          <div className="space-y-2.5 pt-3 border-t border-pink-100/60">
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => {
                  onAddToCart(product);
                  setAddedFeedback(true);
                  setTimeout(() => setAddedFeedback(false), 2000);
                }}
                className={`flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-cinzel font-bold text-[10px] tracking-widest transition-all duration-300 shadow-2xs cursor-pointer transform hover:-translate-y-0.5 ${
                  addedFeedback
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                    : 'bg-pink-600 hover:bg-pink-500 text-white'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>¡Agregado!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Agregar al Carrito</span>
                  </>
                )}
              </button>

              <a
                id="whatsapp-checkout-btn"
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200/50 font-cinzel font-bold text-[10px] tracking-widest rounded-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-0.5 shadow-2xs"
              >
                <Send className="w-3 h-3" />
                <span>Pedir sólo este</span>
              </a>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2 rounded-xl border border-pink-100 bg-white hover:bg-pink-50/50 text-slate-500 hover:text-pink-600 transition-all text-[9.5px] font-bold cursor-pointer font-cinzel tracking-wider flex items-center justify-center gap-1.5 active:scale-95 shadow-3xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Seguir Comprando / Volver al Catálogo</span>
            </button>

            <p className="text-[9px] text-center text-slate-400 leading-normal font-light">
              Agregue múltiples detalles gourmet a su pedido y confírmelos juntos en un solo mensaje de WhatsApp, o haga clic en "Pedir sólo este" para coordinar de inmediato con un asesor.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
