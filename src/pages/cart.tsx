import { useEffect, useState } from "react";
import { CartItem, Product } from "../types";
import { addToCart, getCart, deleteFromCart, saveCart } from "../api/cart";
import { getAllProducts } from "../api/products";
import { createOrder } from "../api/orders";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  async function loadCartWithProducts() {
    const cartResponse = await getCart();
    setCartItems(cartResponse.items ?? []);
    const products = await getAllProducts();
    setAllProducts(products);
  }
  useEffect(() => {
    loadCartWithProducts();
  }, []);

  async function quantityIncrease(productId: string) {
    await addToCart(productId, 1);
    await loadCartWithProducts();
  }

  async function quantityDecrease(productId: string) {
    const currentItem = cartItems.find((item) => item.productId === productId);
    if (!currentItem) return;

    if (currentItem.quantity <= 1) {
      await deleteFromCart(productId);
    } else {
      const nextItems = cartItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
      await saveCart(nextItems);
    }
    await loadCartWithProducts();
  }

  function findProduct(productId: string) {
    return allProducts.find((p) => p.productId === productId);
  }

  function claculator() {
    let sum = 0;
    for (const item of cartItems) {
      const product = findProduct(item.productId);
      if (product) sum += product.price * item.quantity;
    }
    return sum;
  }

  async function onCheckout() {
    if (cartItems.length === 0) {
      alert("cart is empty");
      return;
    }
    const totalPrice = claculator();
    const order = await createOrder({ items: cartItems, totalPrice });
    await saveCart([]);
    await loadCartWithProducts();
    alert(
      `order placed: ${order.orderId} - total $${order.totalPrice}- status ${order.status}`
    );
  }
  const totalPrice = claculator();

  return (
    <div className="cartDiv">
      <h2 className="cartH2">Cart</h2>
      {cartItems.length === 0 && <div>Empty cart</div>}
      <ul className="cartUl">
        {cartItems.map((item) => {
          const product = findProduct(item.productId);
          return (
            <li key={item.productId} className="cartLi">
              {product ? product.name : item.productId} — quantity{" "}
              {item.quantity}{" "}
              <button
                className="cartLi-Button"
                onClick={() => quantityDecrease(item.productId)}
              >
                -
              </button>
              <button
                className="cartli+Button"
                onClick={() => quantityIncrease(item.productId)}
              >
                +
              </button>{" "}
              <button
                className="cartRemoveButton"
                onClick={() =>
                  deleteFromCart(item.productId).then(loadCartWithProducts)
                }
              >
                Remove
              </button>
            </li>
          );
        })}
      </ul>
      <div className="cartTotalDiv">
        <b>Total: ${totalPrice.toFixed(2)}</b>
      </div>
      <button className="cartCheckoutButton" onClick={onCheckout}>
        Checkout
      </button>
    </div>
  );
}
