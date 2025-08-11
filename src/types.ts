export type Role = "seller" | "admin";

export interface User {
  userId: string;
  name: string;
  email: string;
  role: Role;
  address?: string;
  phone?: string;
  createdAt: string;
}

export interface Product {
  productId: string;
  name: string;
  price: number;
  category?: string;
  stock?: number;
  imageURL?: string;
  sellerId: string;
  description?: string;
}
export interface Cart {
  userId: string;
  items: CartItem[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  orderId: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  status: OrderStatus;
  createdAt: string;
}
export type OrderStatus = "pending" | "shipped" | "delivered";

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}
export interface LoginPayload {
  email: string;
  password: string;
}
