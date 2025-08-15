import { useEffect, useState } from "react";
import { getAllProducts } from "../api/products";
import { Product } from "../types";

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getAllProducts()
      .then((fetched) => setProducts(fetched))
      .catch(() => setProducts([]));
  }, []);
  return (
    <div className="productsPageDib">
      <h2 className="productsPageH2">Products</h2>
      {products.length === 0 && (
        <div className="productsPageNoProducts">No products yet.</div>
      )}
      <ul className="productsPageUl">
        {products.map((product) => (
          <li key={product.productId} className="productsPageLi">
            <b>{product.name}</b> — ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
