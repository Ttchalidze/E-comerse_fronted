import { useEffect, useState } from "react";
import { getAllProducts } from "../api/products";
import { Product } from "../types";
import SingleProduct from "../components/singleProduct";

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
      {products.length == 0 && <div>no products yet</div>}
      {products.map((products) => (
        <SingleProduct key={products.productId} product={products} />
      ))}
    </div>
  );
}
