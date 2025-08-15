import { Product } from "../types";
import { addToCart } from "../api/cart";
import { useAuth } from "../auth/auth";

export default function SingleProduct({ product }: { product: Product }) {
  const { token } = useAuth();

  async function onAddToCartClick() {
    if (!token) {
      alert("Please log in First");
      return;
    }
    await addToCart(product.productId, 1);
  }
  return (
    <div className="singleProductDiv">
      <h2 className="singleProductH2">{product.name}</h2>
      <div className="singleProductPrice">Price:${product.price}</div>
      {product.description}&&
      <p className="singleProductParagraph">{product.description}</p>
      <button onClick={onAddToCartClick} className="singleProductButton">
        Add to Cart
      </button>
    </div>
  );
}
