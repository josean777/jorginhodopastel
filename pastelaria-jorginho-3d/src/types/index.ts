export interface Category {
  id: string;
  name: string;
  icon: string;
  sort_order: number;
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  is_popular?: number;
  is_vegetarian?: number;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  notes?: string;
  isCustom3D?: boolean;
  customDetails?: {
    dough: string;
    filling: string;
    toppings: string[];
    sauce: string;
  };
}

export interface CustomPastelState {
  dough: 'Tradicional' | 'Ervas Finas' | 'Pimentada' | 'Integral';
  mainFilling: 'Carne Suculenta' | 'Queijo Mussarela' | 'Frango c/ Catupiry' | 'Carne Seca' | 'Camarão Gourmet' | 'Nutella Doce';
  toppings: string[];
  sauce: 'Molho de Alho da Casa' | 'Geléia de Pimenta' | 'Pimenta Defumada' | 'Maionese Temperada' | 'Nenhum';
  explodedView: boolean;
}

export interface Review {
  id: string;
  customer_name: string;
  rating: number;
  comment: string;
  date?: string;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  delivery_address: string;
  delivery_neighborhood: string;
  payment_method: string;
  total_amount: number;
  status: 'RECEIVED' | 'PREPARING' | 'FRYING' | 'DELIVERING' | 'COMPLETED';
  created_at?: string;
  items?: Array<{
    id: string;
    product_name: string;
    quantity: number;
    price: number;
    notes?: string;
  }>;
}
