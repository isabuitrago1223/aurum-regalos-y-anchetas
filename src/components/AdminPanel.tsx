import React, { useState } from 'react';
import { 
  Plus, 
  FileCode, 
  Sparkles, 
  AlertCircle, 
  CheckCircle,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { Product } from '../types.ts';

interface AdminPanelProps {
  onAddProduct: (productData: Omit<Product, 'id'>) => Promise<boolean>;
  isLoading: boolean;
}

export default function AdminPanel({ onAddProduct, isLoading }: AdminPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'anchetas' | 'desayunos' | 'decoraciones'>('anchetas');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  
  // Feedback states
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Suggested preset Unsplash images for luxury testing
  const presets = [
    { 
      label: 'Ancheta Dulces', 
      url: 'https://images.unsplash.com/photo-1608228079906-4a34780e9282?auto=format&fit=crop&q=80&w=600' 
    },
    { 
      label: 'Desayuno Cama', 
      url: 'https://images.unsplash.com/photo-1495214783159-3503fd1b572d?auto=format&fit=crop&q=80&w=600' 
    },
    { 
      label: 'Decoración Mesa', 
      url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600' 
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(null);
    setError(null);

    // Basic Validation
    if (!name.trim()) {
      setError('El nombre del producto es obligatorio.');
      return;
    }
    if (!price || isNaN(Number(price)) || Number(price) <= 0) {
      setError('Por favor proporcione un precio numérico válido.');
      return;
    }
    if (!image.trim()) {
      setError('La URL de la imagen es obligatoria.');
      return;
    }
    if (!description.trim()) {
      setError('Por favor agregue una descripción corta del producto.');
      return;
    }

    const parsedTags = tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    const successResponse = await onAddProduct({
      name: name.trim(),
      category,
      price: Number(price),
      image: image.trim(),
      description: description.trim(),
      tags: parsedTags.length > 0 ? parsedTags : ['Exclusivo']
    });

    if (successResponse) {
      setSuccess('¡Producto añadido al catálogo exitosamente mediante la API de Aurum!');
      // Reset form
      setName('');
      setPrice('');
      setImage('');
      setDescription('');
      setTags('');
      
      // Auto-hide success after 4 seconds
      setTimeout(() => {
        setSuccess(null);
      }, 4000);
    } else {
      setError('Hubo un error al registrar el producto a través del controlador.');
    }
  };

  return (
    <div 
      id="admin-panel-container"
      className="bg-white border border-pink-100/60 rounded-2xl p-4.5 shadow-2xs space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-pink-50/60 pb-3">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="font-cinzel text-sm font-bold text-slate-800 tracking-wide">
              Gestión de Catálogo Exclusivo
            </h3>
            <span className="bg-pink-100 text-pink-700 border border-pink-200/50 text-[8px] tracking-widest px-2 py-0.5 rounded-full font-bold font-cinzel">
              ADMINISTRACIÓN
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5 font-inter font-light">
            Agregue nuevos productos artesanales y gourmet en tiempo real a la base de datos de Aurum.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            id="toggle-admin-form-btn"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-1 px-3 py-1.5 bg-pink-600 hover:bg-pink-500 text-white text-[10px] font-cinzel font-bold tracking-wider rounded-lg transition-all shadow-sm cursor-pointer"
          >
            <Plus className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`} />
            <span>{isOpen ? 'Cerrar Registro' : 'Registrar Producto'}</span>
          </button>
        </div>
      </div>

      {isOpen && (
        <form 
          id="add-product-form"
          onSubmit={handleSubmit} 
          className="space-y-3 animate-in slide-in-from-top-4 duration-200"
        >
          {/* Status feedback alerts */}
          {error && (
            <div className="bg-red-50 border border-red-100/50 text-red-700 p-2.5 rounded-lg text-[10px] flex items-start gap-2 shadow-2xs">
              <AlertCircle className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="bg-emerald-50 border border-emerald-100/50 text-emerald-700 p-2.5 rounded-lg text-[10px] flex items-start gap-2 shadow-2xs">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Name */}
            <div className="space-y-1">
              <label className="block text-[8.5px] font-cinzel tracking-widest text-pink-500 uppercase font-bold">
                Nombre del Producto
              </label>
              <input
                id="form-product-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Ancheta 'Golden Symphony'"
                className="w-full bg-[#FCF8F9] border border-pink-100 rounded-lg px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition-all font-inter"
              />
            </div>

            {/* Price */}
            <div className="space-y-1">
              <label className="block text-[8.5px] font-cinzel tracking-widest text-pink-500 uppercase font-bold">
                Precio (Pesos COP)
              </label>
              <input
                id="form-product-price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Ej. 165000"
                className="w-full bg-[#FCF8F9] border border-pink-100 rounded-lg px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition-all font-inter"
              />
            </div>

            {/* Category */}
            <div className="space-y-1">
              <label className="block text-[8.5px] font-cinzel tracking-widest text-pink-500 uppercase font-bold">
                Categoría del Producto
              </label>
              <select
                id="form-product-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-[#FCF8F9] border border-pink-100 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-pink-400 transition-all font-inter"
              >
                <option value="anchetas">Anchetas de Regalo</option>
                <option value="desayunos">Desayunos Sorpresa</option>
                <option value="decoraciones">Decoración y Arreglos</option>
              </select>
            </div>

            {/* Tags */}
            <div className="space-y-1">
              <label className="block text-[8.5px] font-cinzel tracking-widest text-pink-500 uppercase font-bold">
                Etiquetas / Tags (separados por coma)
              </label>
              <input
                id="form-product-tags"
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Ej. Chocolates, Aniversario, Lujo"
                className="w-full bg-[#FCF8F9] border border-pink-100 rounded-lg px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition-all font-inter"
              />
            </div>
          </div>

          {/* Image URL with presets helper */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="block text-[8.5px] font-cinzel tracking-widest text-pink-500 uppercase font-bold">
                URL de la Imagen (Resolución recomendada)
              </label>
              <span className="text-[8.5px] font-inter text-slate-400">O selecciona un preajuste rápido:</span>
            </div>
            <input
              id="form-product-image"
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-[#FCF8F9] border border-pink-100 rounded-lg px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition-all font-inter"
            />
            
            {/* Preset Buttons */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {presets.map((p, idx) => (
                <button
                  id={`image-preset-btn-${idx}`}
                  key={idx}
                  type="button"
                  onClick={() => setImage(p.url)}
                  className="px-2 py-0.5 text-[9px] bg-pink-50 border border-pink-100 hover:border-pink-300 text-pink-700 hover:bg-pink-100 rounded transition-colors cursor-pointer"
                >
                  ✨ {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="block text-[8.5px] font-cinzel tracking-widest text-pink-500 uppercase font-bold">
              Descripción Corta
            </label>
            <textarea
              id="form-product-description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Escribe los detalles exclusivos, ingredientes de la ancheta o composición de la decoración..."
              className="w-full bg-[#FCF8F9] border border-pink-100 rounded-lg px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition-all font-inter resize-none"
            />
          </div>

          <div className="flex justify-end pt-1">
            <button
              id="submit-product-btn"
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto px-4 py-2 bg-pink-600 hover:bg-pink-500 disabled:bg-slate-200 text-white font-cinzel font-bold text-[10px] tracking-wider rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              {isLoading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Procesando...</span>
                </>
              ) : (
                <>
                  <span>Registrar mediante API POST</span>
                  <ArrowRight className="w-3 h-3" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
