import { api } from "../axios/axiosClient";
import { Product } from "../types";

export async function getAllProducts(): Promise<Product[]> {
  const response = await api.get("/products");
  return response.data;
}

export async function getUserProducts(): Promise<Product[]> {
  const response = await api.get("/products/seller");
  return response.data;
}

export async function addNewProduct(input: Partial<Product>) {
  const response = await api.post("/products", input);
  return response.data;
}

export async function updateProduct(
  productsId: string,
  patch: Partial<Product>
) {
  const response = await api.patch(`/produtcts/${productsId}`, patch);
  return response.data;
}

export async function deleteProduct(productId: string) {
  const response = await api.delete(`/products/${productId}`);
  return response.data;
}
