export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  isHighlight?: boolean;
  category?: string;
  features?: string[];
  compatibleCars?: string;
  images?: string[];
  variants?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedVariant?: string;
}
