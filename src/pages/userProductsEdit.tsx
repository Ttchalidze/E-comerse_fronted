import React, { useEffect, useState } from "react";
import { Product } from "../types";
import { addNewProduct, getUserProducts, updateProduct } from "../api/products";
import { useNavigate, useParams } from "react-router-dom";

export default function UserProductEdit() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(productId);

  const [name, setName] = useState(" ");
  const [price, setPrice] = useState<number>(0);
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    getUserProducts().then((myProducts) => {
      const editProducts = myProducts.find((p) => p.productId === productId);
      if (editProducts) {
        setName(editProducts.name);
        setPrice(editProducts.price);
        setDescription(editProducts.description || "");
      }
    });
  }, [productId, isEdit]);
  async function onUserSubmitEvent(event: React.FormEvent) {
    event.preventDefault();
    const payload: Partial<Product> = { name, price, description };
    if (isEdit && productId) {
      await updateProduct(productId, payload);
    } else {
      await addNewProduct(payload);
    }
    navigate("user-products");
  }

  return (
    <div className="userProductDiv">
      <h2 className="userProductName">{isEdit ? "Edit" : "New"}</h2>
      <form onSubmit={onUserSubmitEvent} className="userProductForm">
        <input
          className="userProductName"
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="userProductPrice"
          placeholder="price"
          type="number"
          value={price}
          onChange={(e) => setPrice(parseFloat(e.target.value || "0"))}
        />
        <textarea
          className="userProductDescription"
          placeholder="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button className="userProductButton" type="submit">
          {isEdit ? "Save" : "Create"}
        </button>
      </form>
    </div>
  );
}
