import React from 'react';
import { 
  X, 
  Sparkles, 
  Gift, 
  Coffee, 
  Flower2, 
  Layers, 
  MapPin, 
  Phone, 
  Clock, 
  FileCode2,
  ExternalLink,
  ArrowLeft
} from 'lucide-react';
import { CategoryFilter } from '../types.ts';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
}

export default function Sidebar({ 
  isOpen, 
  onClose, 
  activeCategory, 
  onSelectCategory 
}: SidebarProps) {
  
  const categories: { id: CategoryFilter; label: string; count?: number; icon: React.ReactNode }[] = [
    { id: 'todas', label: 'Todo el Catálogo', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'anchetas', label: 'Anchetas de Regalo', icon: <Gift className="w-3.5 h-3.5" /> },
    { id: 'desayunos', label: 'Desayunos Sorpresa', icon: <Coffee className="w-3.5 h-3.5" /> },
    { id: 'decoraciones', label: 'Decoraciones y Arreglos', icon: <Flower2 className="w-3.5 h-3.5" /> }
  ];

  return (
    <>
      {/* Background Overlay */}
      {isOpen && (
        <div 
          id="sidebar-overlay"
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Slide-out Sidebar Drawer */}
      <aside
        id="sidebar-container"
        className={`fixed top-0 left-0 h-full w-56 bg-white border-r border-pink-100 shadow-xl z-50 transform transition-transform duration-300 ease-out flex flex-col justify-between ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-3.5 border-b border-pink-100/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 select-none">
              <span className="text-pink-600 font-cinzel text-base tracking-widest font-bold">AURUM</span>
              <Sparkles className="w-3 h-3 text-pink-400 animate-pulse" />
            </div>
            <button 
              id="close-sidebar-btn"
              onClick={onClose}
              className="p-1 px-2 rounded-lg hover:bg-pink-50 text-slate-400 hover:text-pink-600 transition-all cursor-pointer flex items-center gap-1 text-[9px] font-bold border border-transparent hover:border-pink-200/50"
              aria-label="Cerrar menú"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver</span>
            </button>
          </div>
          <p className="text-[9px] text-slate-400 mt-1 font-inter tracking-wide font-light leading-relaxed">
            Momentos inolvidables envueltos en amor y dulzura.
          </p>
        </div>

        {/* Categories Section */}
        <div className="flex-1 overflow-y-auto px-3 py-3.5 space-y-3.5">
          <div>
            <h3 className="text-[8px] font-cinzel tracking-[0.2em] text-pink-500 font-bold uppercase mb-1.5">
              Categorías Exclusivas
            </h3>
            <ul className="space-y-0.5">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <li key={cat.id}>
                    <button
                      id={`cat-btn-${cat.id}`}
                      onClick={() => {
                        onSelectCategory(cat.id);
                        onClose(); // Auto-close on mobile
                      }}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[9.5px] tracking-wider uppercase font-cinzel transition-all duration-300 cursor-pointer ${
                        isActive 
                          ? 'bg-pink-50 text-pink-700 font-bold shadow-2xs' 
                          : 'text-slate-600 hover:text-pink-600 hover:bg-pink-50/40'
                      }`}
                    >
                      <span className={`${isActive ? 'text-pink-500' : 'text-slate-400'}`}>
                        {cat.icon}
                      </span>
                      <span className="tracking-wide">{cat.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-2.5 border-t border-pink-50/60">
            <h3 className="text-[8px] font-cinzel tracking-[0.2em] text-purple-500 font-bold uppercase mb-1">
              Asistencia Premium
            </h3>
            <p className="text-[9px] text-slate-400 leading-relaxed font-light font-inter">
              Nuestros asesores floristas e instructores gourmet le guiarán en cada detalle para confeccionar la experiencia perfecta.
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="p-3.5 bg-pink-50/20 border-t border-pink-100/60 space-y-2.5">
          <div className="space-y-1 text-[9px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <Phone className="w-2.5 h-2.5 text-pink-500" />
              <span className="font-light">+57 319 381 4755</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-2.5 h-2.5 text-pink-500" />
              <span className="font-light">Avenida 39a #62-42, Medellín-Bello</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-2.5 h-2.5 text-pink-500" />
              <span className="font-light">Lunes a Sábado: 8am - 7pm</span>
            </div>
          </div>
          <div className="text-center pt-1.5 border-t border-pink-100/50">
            <p className="text-[8px] text-pink-400 font-cinzel tracking-wider">
              AURUM © 2026 | Pastel Minimalist
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
