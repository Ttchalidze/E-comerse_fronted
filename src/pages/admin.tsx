import { useEffect, useState } from "react";
import {
  adminDeleteOrder,
  adminDeleteProduct,
  adminDeleteUser,
  adminGetOrders,
  adminGetProducts,
  adminGetUsers,
} from "../api/admin";
import { Order, Product, User } from "../types";

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  async function load() {
    try {
      setUsers(await adminGetUsers());
    } catch {}
    try {
      setProducts(await adminGetProducts());
    } catch {}
    try {
      setOrders(await adminGetOrders());
    } catch {}
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="adminDiv">
      <h2 className="adminH2">Admin</h2>

      <h3 className="adminH3">Users</h3>
      <ul className="adminUl">
        {users.map((user) => (
          <li key={user.userId} className="adminLi">
            {user.name} ({user.email}) role={user.role}{" "}
            <button
              onClick={() => adminDeleteUser(user.userId).then(load)}
              className="adminLiButton"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <h3 className="adminH3">Products</h3>
      <ul className="adminUl">
        {products.map((product) => (
          <li key={product.productId} className="adminLi">
            {product.name} — ${product.price}{" "}
            <button
              onClick={() => adminDeleteProduct(product.productId).then(load)}
              className="adminLiButton"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <h3 className="adminH3">Orders</h3>
      <ul className="adminUl">
        {orders.map((order) => (
          <li key={order.orderId} className="adminLi">
            {order.orderId} — ${order.totalPrice} — {order.status}
            <button
              onClick={() => adminDeleteOrder(order.orderId).then(load)}
              className="adminLiButton"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
