import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import api from "../../api/config";
import CardWrapper from "../../Components/CardWrapper";

import { Toaster, toast } from "react-hot-toast";

export default function NewProduct() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/categories")
      .then((res) => {
        setCategories(res.data);
      })
      .catch((msg) => toast.error(msg.message));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);

    const newProduct = {
      name: name,
      price: Number(price),
      categoryId: Number(categoryId),
      count: 0,
      isInCart: false,
    };

    api
      .post("/products", newProduct)
      .then(() => {
        toast.success("Product added successfully!");
        navigate("/admin");
      })
      .catch((msg) => {
        toast.error(msg.message);
        setBusy(false);
      });
  }

  return (
    <CardWrapper title="Add New Product" maxWidth="480px">
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Product Name</span>
          </label>
          <input
            placeholder="Pizza"
            className="input input-bordered w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text">Price </span>
          </label>
          <input
            type="number"
            placeholder="0.00"
            className="input input-bordered w-full"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text">Category</span>
          </label>
          <select
            className="select select-bordered w-full"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            required
          >
            <option value="">Choose Category</option>
            {categories.map((categoryItem) => (
              <option key={categoryItem.id} value={categoryItem.id}>
                {categoryItem.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            className="btn btn-primary flex-1"
            disabled={busy}
          >
            {busy ? "Saving..." : "Save Product"}
          </button>
          <button
            type="button"
            className="btn "
            onClick={() => navigate("/admin")}
          >
            Cancel
          </button>
        </div>
      </form>
    </CardWrapper>
  );
}
