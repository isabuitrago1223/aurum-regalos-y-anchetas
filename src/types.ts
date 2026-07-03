export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'anchetas' | 'desayunos' | 'decoraciones';
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type CategoryFilter = 'todas' | 'anchetas' | 'desayunos' | 'decoraciones';
