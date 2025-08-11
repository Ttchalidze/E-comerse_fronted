import { api } from "../axios/axiosClient";
import { Cart, CartItem } from "../types";

export async function getCart(): Promise<Cart | { items: CartItem[] }> {
  try {
    const response = await api.get("/cart");
    return response.data;
  } catch {
    return { items: [] };
  }
}

export async function addToCart(productId: string, quantity: number = 1) {
  const existingCart = await getCart();
  const itemsToAdd = (existingCart.items ?? []).slice();

  const existingIndex = itemsToAdd.findIndex(
    (item) => item.productId === productId
  );
  if (existingIndex >= 0) {
    const existingItem = itemsToAdd[existingIndex];
    itemsToAdd[existingIndex] = {
      productId,
      quantity: existingItem.quantity + quantity,
    };
  } else {
    itemsToAdd.push({ productId, quantity });
  }
  return saveCart(itemsToAdd);
}

export async function saveCart(items: CartItem[]) {
  const response = await api.post("/cart", { items });
  return response.data;
}

export async function deleteFromCart(productId: string) {
  const response = await api.delete(`/cart/${productId}`);
  return response.data;
}
