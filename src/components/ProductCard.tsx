import { Sparkles, Trash2, ShoppingCart } from 'lucide-react';
import { Product } from '../types.ts';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onViewDetails: (product: Product) => void;
  onDeleteProduct?: (id: number) => void | Promise<void>;
  onAddToCart: (product: Product) => void;
  isAdminMode: boolean;
}

export default function ProductCard({ 
  product, 
  onViewDetails, 
  onDeleteProduct, 
  onAddToCart,
  isAdminMode 
}: ProductCardProps) {
  
  // Convert category string to spanish display label
  const categoryLabels = {
    anchetas: 'Ancheta de Regalo',
    desayunos: 'Desayuno Sorpresa',
    decoraciones: 'Decoración de Evento'
  };

  // Format COP price format (e.g. $185.000)
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div 
      id={`product-card-${product.id}`}
      className="group relative bg-white border border-pink-100/50 rounded-lg p-2.5 shadow-[0_1px_3px_rgba(244,114,182,0.03)] hover:shadow-xs hover:border-pink-200/50 transition-all duration-300 flex flex-col justify-between"
    >
      {/* Category Ribbon */}
      <span className="absolute top-3 left-3 bg-white/95 text-pink-600 border border-pink-100/40 text-[7px] font-cinzel tracking-wider px-1.5 py-0.2 rounded-full z-10 font-bold backdrop-blur-sm shadow-2xs">
        {categoryLabels[product.category] || product.category}
      </span>

      {/* Admin Delete Action Overlay */}
      {isAdminMode && onDeleteProduct && (
        <button
          id={`delete-btn-card-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            if (confirm(`¿Estás seguro de que deseas eliminar "${product.name}" del catálogo?`)) {
              onDeleteProduct(product.id);
            }
          }}
          className="absolute top-3 right-3 bg-red-50 text-red-500 border border-red-100/40 p-1 rounded-full z-10 hover:bg-red-500 hover:text-white transition-all cursor-pointer shadow-2xs"
          title="Eliminar producto"
        >
          <Trash2 className="w-2.5 h-2.5" />
        </button>
      )}

      {/* Image Container with Zoom effect */}
      <div 
        className="relative w-full h-28 overflow-hidden bg-pink-50 rounded-md cursor-pointer"
        onClick={() => onViewDetails(product)}
      >
        <img 
          src={product.image} 
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-102 rounded-md"
        />
        {/* Subtle radial pink glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-pink-500/5 via-transparent to-transparent opacity-40" />
      </div>

      {/* Card Content */}
      <div className="pt-2 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          {/* Tags */}
          <div className="flex flex-wrap gap-0.5">
            {product.tags && product.tags.map((tag, idx) => (
              <span 
                key={idx} 
                className="text-[7px] font-mono tracking-wider uppercase text-pink-500 bg-pink-50 border border-pink-100/20 px-1 py-0.2 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 
            onClick={() => onViewDetails(product)}
            className="font-bold text-slate-800 text-[10.5px] hover:text-pink-600 transition-colors cursor-pointer tracking-wide line-clamp-1 pt-0.5 font-cinzel"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-slate-400 text-[9px] leading-normal line-clamp-2 font-light">
            {product.description}
          </p>
        </div>

        {/* Pricing and Action Row */}
        <div className="mt-2 pt-1 border-t border-pink-50/50 flex items-center justify-between">
          <div className="space-y-0">
            <span className="text-[7.5px] uppercase tracking-widest text-pink-400 font-bold font-cinzel">Precio</span>
            <div className="text-xs font-serif font-bold text-pink-600">
              {formatPrice(product.price)}
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onViewDetails(product)}
              className="p-1 rounded bg-pink-50 hover:bg-pink-100 text-pink-600 transition-colors text-[9px] font-bold cursor-pointer"
              title="Ver detalles exclusivos"
            >
              <Sparkles className="w-2.5 h-2.5" />
            </button>
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="flex items-center gap-0.5 bg-pink-600 hover:bg-pink-500 text-white py-0.5 px-2 rounded transition-all text-[9.5px] font-bold cursor-pointer shadow-2xs active:scale-95 font-cinzel tracking-wider"
              title="Agregar al carrito"
            >
              <ShoppingCart className="w-2.5 h-2.5" />
              <span>Agregar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
