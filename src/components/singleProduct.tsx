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
    <div className="productDiv">
      <h2 className="productName">{product.name}</h2>
      <div className="productPrice">Price:${product.price}</div>
      {product.description}&&
      <p className="productParagraph">{product.description}</p>
      <button onClick={onAddToCartClick} className="productButton">
        Add to Cart
      </button>
    </div>
  );
}
