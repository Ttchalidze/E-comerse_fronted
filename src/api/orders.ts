import { api } from "../axios/axiosClient";
import { CartItem, Order } from "../types";

export async function createOrder(items: CartItem[]): Promise<Order> {
  const response = await api.post("/orders", { items });
  return response.data;
}

export async function updteOrder(
  orderId: string,
  patch: Partial<Pick<Order, "items" | "totalPrice" | "status">>
): Promise<Order> {
  const response = await api.patch(`/orders/${orderId}`, patch);
  return response.data;
}
export async function deletOrder(orderId: string): Promise<void> {
  await api.delete(`order/${orderId}`);
}
