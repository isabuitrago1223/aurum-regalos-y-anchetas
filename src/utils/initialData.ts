export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'anchetas' | 'desayunos' | 'decoraciones';
  tags: string[];
}

export const initialProducts: Product[] = [
  {
    id: 1,
    name: "Ancheta Premium 'Golden Delight'",
    description: "Una selección exclusiva de vinos de reserva, quesos maduros, chocolates de origen y galletas artesanales. Presentada en una cesta de madera tejida a mano con detalles dorados de Aurum.",
    price: 185000,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
    category: "anchetas",
    tags: ["Exclusivo", "Gourmet", "Regalo"]
  },
  {
    id: 2,
    name: "Ancheta 'Chocolat Obsession'",
    description: "El paraíso para los amantes del cacao. Trufas belgas, bombones artesanales rellenos, chocolate amargo al 75% y un espumoso brut para maridar. Decorada con cinta de satén color champaña.",
    price: 120000,
    image: "https://images.unsplash.com/photo-1549007994-cb92ca8a3b77?auto=format&fit=crop&q=80&w=600",
    category: "anchetas",
    tags: ["Chocolates", "Premium", "Dulce"]
  },
  {
    id: 3,
    name: "Desayuno 'Despertar Imperial'",
    description: "Un despertar inigualable. Croissants franceses recién horneados, waffles con frutos del bosque, jugo natural de naranja, café premium de origen y una mini torta artesanal. Servido en bandeja de madera noble.",
    price: 95000,
    image: "https://images.unsplash.com/photo-1513442542250-854d436a73f2?auto=format&fit=crop&q=80&w=600",
    category: "desayunos",
    tags: ["Desayuno", "Sorpresa", "Completo"]
  },
  {
    id: 4,
    name: "Desayuno Gourmet 'Matinée Aurum'",
    description: "Parfait de yogur griego con granola de la casa, tostadas de masa madre con aguacate y salmón ahumado, té infusionado y capuchino caliente. Un inicio de día saludable y elegante.",
    price: 110000,
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80&w=600",
    category: "desayunos",
    tags: ["Saludable", "Gourmet", "Premium"]
  },
  {
    id: 5,
    name: "Arreglo Floral 'Aurum Blossom'",
    description: "Un exquisito ensamble de rosas color crema, lirios blancos y follaje de eucalipto en un jarrón de vidrio soplado con filos dorados. Acompañado de una tarjeta de felicitación caligrafiada a mano.",
    price: 145000,
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=600",
    category: "decoraciones",
    tags: ["Flores", "Elegante", "Aniversario"]
  },
  {
    id: 6,
    name: "Decoración de Eventos 'Golden Aura'",
    description: "Decoración minimalista para celebraciones íntimas. Arco orgánico de globos en tonos perla, champaña y cromo dorado, backdrop circular personalizado y bases cilíndricas para postres.",
    price: 450000,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600",
    category: "decoraciones",
    tags: ["Globos", "Eventos", "Premium"]
  }
];
