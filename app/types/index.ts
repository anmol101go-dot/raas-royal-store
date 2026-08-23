// app/types/index.ts
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  formattedPrice: string;
  image: string;
}

export interface CartItem extends Product {
  size: string;
  quantity: number;
}

export interface BespokeFormData {
  fullName: string;
  email: string;
  phone: string;
  category: string;
  preferredDate: string;
  notes: string;
}