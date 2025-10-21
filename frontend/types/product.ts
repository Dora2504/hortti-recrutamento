export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  volume?: number;
  weight?: number;
  imageUrl?: string;
  createdAt: string;
}