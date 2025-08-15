import { api } from "../axios/axiosClient";
import { User } from "../types";

export async function getCurrentUser(): Promise<User> {
  const response = await api.get("/users/me");
  return response.data;
}
export async function updateCurrentUser(
  patch: Partial<Pick<User, "name" | "address" | "phone">>
): Promise<User> {
  const response = await api.patch("/users/me", patch);
  return response.data;
}
