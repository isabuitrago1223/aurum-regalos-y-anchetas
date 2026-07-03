import { X, Trash2, Plus, Minus, Send, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types.ts';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  
  // Format COP currency
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  // Calculate total price
  const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Generate customized WhatsApp text for checkout
  const getWhatsAppLink = () => {
    const phoneNumber = '573193814755'; // Aurum main phone number
    
    let itemsText = '';
    cartItems.forEach((item) => {
      itemsText += `• ${item.quantity}x ${item.product.name} (${formatPrice(item.product.price * item.quantity)})\n`;
    });

    const messageText = `¡Hola Aurum! 🌸✨ Me gustaría ordenar los siguientes productos de su catálogo:\n\n${itemsText}\n*Total del Pedido:* ${formatPrice(total)} COP\n\n¿Me podrían ayudar a coordinar el envío, fecha de entrega y dedicatoria? Muchas gracias.`;
    
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageText)}`;
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-neutral-950/40 backdrop-blur-xs z-50 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Cart Drawer Container */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[280px] bg-white border-l border-pink-100 shadow-xl z-55 transform transition-transform duration-300 ease-out flex flex-col justify-between ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-3 border-b border-pink-100/60 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full bg-pink-50 flex items-center justify-center text-pink-600">
              <ShoppingBag className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 className="font-cinzel text-xs font-bold text-slate-800 tracking-wide">
                Su Pedido
              </h3>
              <p className="text-[8px] text-slate-400 font-inter tracking-wide uppercase font-bold">
                {cartItems.length} {cartItems.length === 1 ? 'Producto' : 'Productos'}
              </p>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="p-1 px-2 rounded-lg hover:bg-pink-50 text-slate-400 hover:text-pink-600 transition-all cursor-pointer flex items-center gap-1 text-[9px] font-bold border border-transparent hover:border-pink-200/50"
            aria-label="Cerrar carrito"
          >
            <span>Volver</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-2 py-10">
              <div className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-300">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <p className="font-cinzel text-[11px] font-bold text-slate-700">El carrito está vacío</p>
                <p className="text-[9px] text-slate-400 max-w-[180px] mx-auto mt-0.5 leading-relaxed font-light font-inter">
                  Explore nuestro catálogo y agregue sus detalles favoritos.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between pb-1 border-b border-pink-50/60">
                <span className="text-[8.5px] font-bold text-pink-400 uppercase tracking-widest">Ítems</span>
                <button
                  onClick={onClearCart}
                  className="text-[8.5px] text-red-500 hover:text-red-700 font-bold uppercase tracking-widest cursor-pointer"
                >
                  Vaciar Todo
                </button>
              </div>

              <div className="space-y-1.5">
                {cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center gap-2 p-1.5 bg-pink-50/15 border border-pink-100/40 rounded-lg transition-all hover:bg-pink-50/25"
                  >
                    {/* Thumbnail */}
                    <div className="w-10 h-10 rounded bg-pink-50 overflow-hidden flex-shrink-0 border border-pink-100/50">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-800 text-[10px] truncate leading-tight font-cinzel">
                        {item.product.name}
                      </h4>
                      <p className="text-[8.5px] text-pink-600 font-serif font-bold mt-0.5">
                        {formatPrice(item.product.price)} c/u
                      </p>
                      
                      {/* Subtotal */}
                      <p className="text-[8px] text-slate-400 font-inter mt-0.5">
                        Subtotal: <span className="font-semibold text-slate-600">{formatPrice(item.product.price * item.quantity)}</span>
                      </p>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col items-end justify-between gap-1">
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-0.5 rounded text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                        title="Eliminar de la lista"
                      >
                        <Trash2 className="w-2.5 h-2.5" />
                      </button>

                      <div className="flex items-center bg-white border border-pink-100/60 rounded p-0.5 shadow-2xs">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="p-0.5 text-slate-500 hover:text-pink-600 hover:bg-pink-50 rounded transition-all cursor-pointer"
                        >
                          <Minus className="w-1.5 h-1.5" />
                        </button>
                        <span className="px-0.5 text-[9px] font-bold text-slate-700 min-w-[12px] text-center font-mono">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="p-0.5 text-slate-500 hover:text-pink-600 hover:bg-pink-50 rounded transition-all cursor-pointer"
                        >
                          <Plus className="w-1.5 h-1.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer area */}
        {cartItems.length > 0 && (
          <div className="p-3 bg-pink-50/10 border-t border-pink-100/60 space-y-2.5">
            <div className="space-y-0.5">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-400 font-inter">Subtotal</span>
                <span className="font-semibold text-slate-600">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between items-center border-t border-pink-100/40 pt-1">
                <span className="text-[9px] font-bold uppercase tracking-wider text-pink-500 font-cinzel">Total del Pedido</span>
                <span className="text-sm font-serif font-bold text-pink-600">{formatPrice(total)}</span>
              </div>
              <p className="text-[7.5px] text-slate-400 font-light leading-normal font-inter">
                * El IVA está incluido. Los costos de entrega se calculan con el asesor por WhatsApp según la ubicación en Medellín-Bello.
              </p>
            </div>

            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-1 px-3 py-2 bg-pink-600 hover:bg-pink-500 text-white font-cinzel font-bold text-[10px] tracking-widest rounded-lg transition-all duration-300 shadow-xs cursor-pointer transform hover:-translate-y-0.5"
            >
              <Send className="w-3 h-3" />
              <span>Pedir por WhatsApp</span>
            </a>
          </div>
        )}
      </aside>
    </>
  );
}
