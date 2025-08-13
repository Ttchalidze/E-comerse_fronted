import { useEffect, useState } from "react";
import { Product } from "../types";
import { deleteProduct, getUserProducts } from "../api/products";
import { Link, useNavigate } from "react-router-dom";

export default function UserProductListing() {
  const [userProducts, setUserProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  async function loadUserProducts() {
    const products = await getUserProducts();
    setUserProducts(products);
  }

  useEffect(() => {
    loadUserProducts();
  }, []);

  async function onDeleteClick(productId: string) {
    const deleting = window.confirm("Are you sure you want to delete?");
    if (!deleting) return;
    await deleteProduct(productId);
    await loadUserProducts();
  }

  // to create new prodict listing
  async function onNewProductClick() {
    navigate("/user-products/new");
  }

  return (
    <div className="userProductListingDiv">
      <h2 className="userProductListingName">My Products</h2>
      <button
        onClick={onNewProductClick}
        className="userProductListingNewProduct"
      >
        New Product
      </button>
      {userProducts.length === 0 && (
        <div className="userProductListingNoProduct">
          You have no products yet.
        </div>
      )}
      <ul className="userProductListingUL">
        {userProducts.map((product) => (
          <li key={product.productId} className="userProductListingLi">
            <b>{product.name}</b>-${product.price}{" "}
            <Link to={`/user-products/${product.productId}/edit`}>Edit</Link>{" "}
            <button
              onClick={() => onDeleteClick(product.productId)}
              className="userProductListingDeleteButton"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
