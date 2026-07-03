import { useState, useEffect } from 'react';
import { 
  Menu, 
  Search, 
  Sparkles, 
  SlidersHorizontal, 
  HelpCircle,
  FileCode,
  ArrowRight,
  ArrowLeft,
  Shield,
  Phone,
  Gift,
  Coffee,
  Flower2,
  ShoppingCart
} from 'lucide-react';
import Sidebar from './components/Sidebar.tsx';
import ProductCard from './components/ProductCard.tsx';
import ProductModal from './components/ProductModal.tsx';
import AdminPanel from './components/AdminPanel.tsx';
import CartDrawer from './components/CartDrawer.tsx';
import { Product, CategoryFilter, CartItem } from './types.ts';
// @ts-ignore
import logoImage from './assets/images/aurum_logo_1782852116764.jpg';

export default function App() {
  // Main states
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('todas');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdminMode, setIsAdminMode] = useState(true); // Default true so they can easily test the API/DELETE immediately!
  
  // Shopping Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('aurum_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('aurum_cart', JSON.stringify(cart));
  }, [cart]);

  // Cart action handlers
  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCart(prevCart => 
      prevCart.map(item => 
        item.product.id === productId 
          ? { ...item, quantity: newQuantity } 
          : item
      )
    );
  };

  const handleRemoveCartItem = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // API error/success flags
  const [apiError, setApiError] = useState<string | null>(null);

  // Fetch all products from Node.js Express Backend
  const fetchProducts = async () => {
    setIsLoading(true);
    setApiError(null);
    try {
      const response = await fetch('/api/products');
      if (!response.ok) {
        throw new Error('No se pudo establecer comunicación con el backend de Aurum.');
      }
      const data = await response.json();
      setProducts(data);
    } catch (error: any) {
      console.error('Error fetching products:', error);
      setApiError(error.message || 'No se pudo conectar a la base de datos.');
    } finally {
      setIsLoading(false);
    }
  };

  // On mount, load initial catalog
  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle product creation via POST
  const handleAddProduct = async (productData: Omit<Product, 'id'>): Promise<boolean> => {
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
      });
      
      if (!response.ok) {
        throw new Error('Error al enviar los datos al servidor.');
      }
      
      // Refresh list to pull new item from persistent JSON DB
      await fetchProducts();
      return true;
    } catch (err) {
      console.error('Error adding product:', err);
      return false;
    }
  };

  // Handle product deletion via DELETE
  const handleDeleteProduct = async (id: number) => {
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        throw new Error('Error al procesar la eliminación en el servidor.');
      }
      
      // Refresh list
      await fetchProducts();
    } catch (err) {
      console.error('Error deleting product:', err);
      alert('Ocurrió un error al intentar eliminar el producto.');
    }
  };

  // Filter products by active category and search input
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'todas' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Spanish category header display names
  const categoryHeaderTitle = {
    todas: 'Catálogo de Lujo Completo',
    anchetas: 'Anchetas Regalo Artesanal',
    desayunos: 'Desayunos Sorpresa Premium',
    decoraciones: 'Decoración y Arreglos Exclusivos'
  };

  return (
    <div className="min-h-screen bg-[#FCF8F9] text-slate-800 flex flex-col font-sans">
      
      {/* 1. Header Navigation */}
      <header className="sticky top-0 z-40 bg-[#FCF8F9]/95 backdrop-blur-md border-b border-pink-100/60 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-13 flex items-center justify-between">
          
          {/* Left: Left-aligned Hamburger menu trigger */}
          <div className="flex items-center gap-3">
            <button
              id="open-sidebar-btn"
              onClick={() => setIsSidebarOpen(true)}
              className="p-1.5 rounded-lg hover:bg-pink-50 border border-pink-100/80 text-slate-600 hover:text-pink-600 hover:border-pink-300 transition-all flex items-center gap-1.5 cursor-pointer group bg-white shadow-2xs"
              aria-label="Abrir menú de categorías"
            >
              <Menu className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline text-[9px] font-cinzel tracking-widest font-bold text-slate-700">Categorías</span>
            </button>
          </div>

          {/* Center: Brand logo & name */}
          <div className="flex items-center gap-1.5 select-none">
            <img 
              src={logoImage} 
              alt="Aurum Decoraciones Logo" 
              className="w-8.5 h-8.5 rounded-full object-cover border border-pink-100 shadow-2xs hover:scale-105 transition-transform duration-300"
            />
            <div className="text-left">
              <h1 className="text-sm sm:text-base font-bold font-cinzel tracking-[0.25em] text-pink-600 leading-none">
                AURUM
              </h1>
              <p className="text-[6.5px] sm:text-[7.5px] tracking-[0.2em] text-pink-400 uppercase font-bold font-cinzel mt-0.5">
                Decoraciones y Detalles
              </p>
            </div>
          </div>

          {/* Right: Interactive Shopping Cart */}
          <div className="flex items-center gap-2">
            <button
              id="header-cart-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative p-1.5 px-2.5 rounded-lg bg-pink-50 hover:bg-pink-100 text-pink-600 hover:text-pink-700 border border-pink-100/50 flex items-center gap-1.5 cursor-pointer shadow-2xs group transition-all"
              title="Ver mi carrito de compras"
            >
              <ShoppingCart className="w-3.5 h-3.5 group-hover:scale-105 transition-transform" />
              <span className="hidden sm:inline font-cinzel text-[9px] font-bold tracking-widest text-slate-700">Pedido</span>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-[7.5px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white animate-bounce">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 2. Left Navigation Sidebar Drawer */}
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* 3. Hero / Catalog Welcome Section */}
      <section className="relative overflow-hidden bg-white border-b border-pink-100/60 py-6 sm:py-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(244,114,182,0.04),transparent)]" />
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-pink-50 border border-pink-100/60 rounded-full text-[8px] text-pink-600 font-cinzel font-bold tracking-widest uppercase">
            <Sparkles className="w-2 h-2 text-pink-500 animate-spin-slow" />
            <span>Regalos de Lujo e Inspiración</span>
          </div>

          <h2 className="text-lg sm:text-2xl font-bold font-cinzel text-slate-800 tracking-wider">
            Detalles Únicos para Momentos Memorables
          </h2>
          <p className="max-w-xl mx-auto text-[10.5px] sm:text-xs text-slate-500 font-light font-inter leading-relaxed">
            Sorprenda a quienes más ama con nuestro catálogo exclusivo de anchetas artesanales, desayunos gourmet sorpresa preparados al amanecer y decoraciones de ensueño para eventos íntimos.
          </p>

          {/* 4. Elegant Product Search Area */}
          <div className="max-w-md mx-auto pt-1 flex flex-col sm:flex-row items-center gap-2">
            <div className="relative flex-1 w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-3.5 w-3.5 text-pink-400" />
              </div>
              <input
                id="catalog-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar canastas, desayunos gourmet, globos, tags..."
                className="w-full pl-8 pr-16 py-1.5 bg-white border border-pink-100 rounded-lg text-[11px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition-all font-inter shadow-xs"
              />
              <div className="absolute inset-y-1 right-1 flex items-center">
                <span className="hidden sm:inline bg-pink-50 border border-pink-100 text-pink-700 text-[8px] font-mono tracking-wider px-2 py-0.5 rounded uppercase font-bold font-cinzel">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'Ítem' : 'Ítems'}
                </span>
              </div>
            </div>

            {/* Gestor de Catálogo button placed next to search bar */}
            <button
              id="admin-toggle-pill"
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`flex items-center justify-center gap-1 w-full sm:w-auto px-3 py-1.5 rounded-lg text-[9px] font-cinzel font-bold tracking-wider transition-all border cursor-pointer ${
                isAdminMode 
                  ? 'bg-pink-100 border-pink-300 text-pink-700' 
                  : 'bg-white border-pink-100 text-slate-500 hover:bg-pink-50 hover:border-pink-200'
              } shadow-xs whitespace-nowrap active:scale-98`}
              title="Alternar panel de administración del catálogo"
            >
              <Shield className="w-3 h-3" />
              <span>{isAdminMode ? 'Gestor: ON' : 'Gestor: OFF'}</span>
            </button>
          </div>
          
          {/* Quick Helper Text */}
          <div className="max-w-md mx-auto flex justify-between px-1 text-[8.5px] text-slate-400 mt-0.5 font-inter">
            <span>
              Pruebe buscando palabras clave como <span className="text-pink-500 font-bold italic">"Chocolates"</span>, <span className="text-pink-500 font-bold italic">"Gourmet"</span> o <span className="text-pink-500 font-bold italic">"Flores"</span>.
            </span>
          </div>
        </div>
      </section>

      {/* 5. Main Catalog Layout */}
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-4 space-y-6">
        
        {/* Category Pill Filters (Mirror Sidebar category triggers) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-pink-100/60 pb-3">
          <div className="flex items-center gap-1.5">
            {selectedCategory !== 'todas' && (
              <button
                onClick={() => setSelectedCategory('todas')}
                className="flex items-center gap-1 text-pink-500 hover:text-pink-600 transition-all mr-2 text-[9px] font-bold font-cinzel tracking-wider cursor-pointer bg-pink-50 hover:bg-pink-100 border border-pink-100/50 px-2 py-0.5 rounded-md"
                title="Volver a todas las categorías"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Volver</span>
              </button>
            )}
            <SlidersHorizontal className="w-3 h-3 text-pink-500" />
            <h3 className="font-cinzel text-xs sm:text-sm font-bold tracking-wider text-slate-800">
              {categoryHeaderTitle[selectedCategory]}
            </h3>
          </div>

          <div className="flex flex-wrap gap-1 justify-center">
            {(['todas', 'anchetas', 'desayunos', 'decoraciones'] as CategoryFilter[]).map((cat) => {
              const isActive = selectedCategory === cat;
              const label = cat === 'todas' ? 'Todos' : cat === 'anchetas' ? 'Anchetas' : cat === 'desayunos' ? 'Desayunos' : 'Decoración';
              return (
                <button
                  id={`pill-filter-${cat}`}
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-0.5 text-[9px] font-cinzel tracking-widest font-bold border rounded transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'bg-pink-600 border-pink-600 text-white shadow-2xs' 
                      : 'bg-white border-pink-100/80 hover:border-pink-300 text-slate-600 hover:text-pink-600'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* API Error Callout */}
        {apiError && (
          <div className="bg-red-50 border border-red-100 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-slate-700">
            <div className="space-y-1">
              <p className="font-bold font-cinzel text-red-600 tracking-wider">Error de Sincronización API</p>
              <p className="text-xs font-inter text-slate-500">{apiError}</p>
            </div>
            <button
              onClick={fetchProducts}
              className="px-4 py-2 bg-white border border-red-200 text-xs font-mono hover:bg-red-50 text-red-600 rounded-xl transition-colors cursor-pointer"
            >
              Reintentar Conectar
            </button>
          </div>
        )}

        {/* Product Grid */}
        {isLoading ? (
          <div className="text-center py-20 space-y-4">
            <div className="w-10 h-10 border-4 border-pink-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="font-cinzel text-xs tracking-widest text-slate-500 font-bold animate-pulse">
              Conectando a base de datos de Aurum...
            </p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white border border-pink-100 rounded-3xl p-8 shadow-sm">
            <HelpCircle className="w-10 h-10 text-pink-400 mx-auto mb-4" />
            <h4 className="font-cinzel text-base font-bold text-slate-800">No se encontraron productos</h4>
            <p className="text-xs text-slate-400 font-inter max-w-md mx-auto mt-2 leading-relaxed font-light">
              No hay artículos que coincidan con "{searchQuery}" para la categoría seleccionada. Intente modificando la búsqueda o agregue un nuevo producto en el panel de pruebas.
            </p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('todas'); }}
              className="mt-4 px-4 py-2 bg-pink-50 border border-pink-100 text-pink-600 hover:bg-pink-600 hover:text-white text-xs rounded-xl transition-all cursor-pointer font-bold"
            >
              Limpiar filtros de búsqueda
            </button>
          </div>
        ) : (
          <div 
            id="products-catalog-grid"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={setSelectedProduct}
                onDeleteProduct={handleDeleteProduct}
                onAddToCart={handleAddToCart}
                isAdminMode={isAdminMode}
              />
            ))}
          </div>
        )}

        {/* 6. Admin Panel (Database POST/DELETE interactive tester) */}
        {isAdminMode && (
          <section className="pt-12 border-t border-pink-100 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <AdminPanel 
              onAddProduct={handleAddProduct}
              isLoading={isLoading}
            />
          </section>
        )}

      </main>

      {/* 7. Brand Ethos and Guarantee Banner */}
      <section className="bg-white border-t border-pink-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-full bg-pink-50 border border-pink-100 flex items-center justify-center mx-auto text-pink-500">
              <Gift className="w-6 h-6" />
            </div>
            <h4 className="font-cinzel text-sm font-bold tracking-widest text-slate-800">
              MÁXIMA EXCLUSIVIDAD
            </h4>
            <p className="text-xs text-slate-500 font-light font-inter max-w-sm mx-auto leading-relaxed">
              Seleccionamos solo ingredientes gourmet premium de origen certificado, empaques suntuosos y vajilla fina.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded-full bg-pink-50 border border-pink-100 flex items-center justify-center mx-auto text-pink-500">
              <Coffee className="w-6 h-6" />
            </div>
            <h4 className="font-cinzel text-sm font-bold tracking-widest text-slate-800">
              FRESCURA MATINAL
            </h4>
            <p className="text-xs text-slate-500 font-light font-inter max-w-sm mx-auto leading-relaxed">
              Nuestros desayunos se preparan desde las 3:00 am bajo rigurosos protocolos culinarios para entregarse tibios y frescos.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded-full bg-pink-50 border border-pink-100 flex items-center justify-center mx-auto text-pink-500">
              <Flower2 className="w-6 h-6" />
            </div>
            <h4 className="font-cinzel text-sm font-bold tracking-widest text-slate-800">
              DISEÑO INTEGRAL
            </h4>
            <p className="text-xs text-slate-500 font-light font-inter max-w-sm mx-auto leading-relaxed">
              Decoraciones florales hechas por floristas expertos y ensambles de globos orgánicos calibrados a precisión matemática.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="bg-white border-t border-pink-100 py-10 text-slate-500 text-xs font-inter font-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="font-cinzel text-xl tracking-widest text-pink-600 font-bold">AURUM</span>
            <span className="text-pink-100">|</span>
            <span className="text-[10px] tracking-wider text-slate-400 font-bold">BOUTIQUE EXCLUSIVA DE DETALLES</span>
          </div>
          
          <div className="flex gap-4">
            <a href="https://wa.me/573193814755" target="_blank" rel="noreferrer" className="hover:text-pink-600 transition-colors font-bold text-slate-600">
              Contacto de Soporte
            </a>
            <span className="text-pink-100">•</span>
            <span className="text-slate-400">Atención Personalizada</span>
          </div>

          <div>
            <p className="text-[10px] text-slate-400 font-light">
              Aurum Regalos de Lujo © 2026. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* 9. Detail Modal */}
      <ProductModal 
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* 10. Interactive Shopping Cart Slider */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
