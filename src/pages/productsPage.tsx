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
    <div>
      <h2>Products</h2>
      {products.length === 0 && <div>No products yet.</div>}
      <ul>
        {products.map((product) => (
          <li key={product.productId}>
            <b>{product.name}</b> — ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
