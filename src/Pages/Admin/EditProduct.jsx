import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import api from "../../api/config";

import { toast } from "react-hot-toast";

export default function EditProduct() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const config = { timeout: 5000 };

    api
      .get("/categories", config)
      .then((res) => {
        setCategories(res.data);
      })
      .catch((msg) => toast.error(msg.message));

    api
      .get("/products/" + id, config)
      .then((res) => {
        setName(res.data.name);
        setPrice(res.data.price);
        setCategoryId(res.data.categoryId);
        setLoading(false);
      })
      .catch((msg) => {
        setError(msg.message);
        toast.error(msg.message);
        setLoading(false);
      });
  }, [id, navigate]);

  function handleUpdate(e) {
    e.preventDefault();
    setBusy(true);

    const updatedData = {
      name: name,
      price: Number(price),
      categoryId: Number(categoryId),
    };

    api
      .patch("/products/" + id, updatedData)
      .then(() => {
        toast.success("Product updated successfully!");
        navigate("/admin");
      })
      .catch((msg) => {
        toast.error(msg.message);
        setBusy(false);
      });
  }

  if (loading === true)
    return (
      <div className="flex justify-center items-center py-20">
        <span className="loading loading-ring loading-xl text-primary"></span>
      </div>
    );

  if (error)
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-4">
        <div className="alert alert-error max-w-md">
          <span>{error}</span>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/admin")}>
          Back to Admin
        </button>
      </div>
    );

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md border rounded-xl bg-base-100 overflow-hidden">
        <div className="p-4 bg-base-200 border-b">
          <h2 className="text-xl font-bold text-center">Edit Product</h2>
        </div>

        <form onSubmit={handleUpdate} className="p-6 space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Product Name</span>
            </label>
            <input
              className="input input-bordered w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Price (EGP)</span>
            </label>
            <input
              type="number"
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
              {categories.map((categoryItem) => (
                <option key={categoryItem.id} value={categoryItem.id}>
                  {categoryItem.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              className="btn btn-primary flex-1"
              disabled={busy}
            >
              {busy ? "Updating..." : "Update Product"}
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
      </div>
    </div>
  );
}
