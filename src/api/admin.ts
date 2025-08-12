import { api } from "../axios/axiosClient";
import type { Order, Product, User } from "../types";

export async function adminFetchUsers(): Promise<User[]> {
  const response = await api.get("/admin/users");
  return response.data;
}

export async function adminFetchProducts(): Promise<Product[]> {
  const response = await api.get("/admin/products");
  return response.data;
}

export async function adminFetchOrders(): Promise<Order[]> {
  const response = await api.get("/admin/orders");
  return response.data;
}

export async function adminDeleteUser(userId: string) {
  const response = await api.delete(`/admin/users/${userId}`);
  return response.data;
}

export async function adminDeleteProduct(productId: string) {
  const response = await api.delete(`/admin/products/${productId}`);
  return response.data;
}

export async function adminDeleteOrder(orderId: string) {
  const response = await api.delete(`/admin/orders/${orderId}`);
  return response.data;
}
