import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import api from "../../api/config";
import CardWrapper from "../../Components/CardWrapper";
import Pagination from "../../Components/Pagination";

import { toast } from "react-hot-toast";

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const navigate = useNavigate();

  useEffect(() => {
    const cfg = { timeout: 5000 };
    api
      .get("/products", cfg)
      .then((res) => setProducts(res.data))
      .catch((msg) => {
        setError(msg.message);
        toast.error(msg.message);
      });

    api
      .get("/categories", cfg)
      .then((res) => {
        setCategories(res.data);
        setLoading(false);
      })
      .catch((msg) => {
        setError(msg.message);
        toast.error(msg.message);
        setLoading(false);
      });
  }, []);

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const pageItems = products.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const getCatName = (id) =>
    categories.find((categoryItem) => Number(categoryItem.id) === Number(id))?.name || "Unknown";

  const handleDelete = (id) => {
    if (window.confirm("Delete this product?")) {
      api
        .delete("/products/" + id)
        .then(() => {
          toast.success("Deleted");
          setProducts(products.filter((product) => product.id !== id));
        })
        .catch((msg) => toast.error(msg.message));
    }
  };

  const action = (
    <button
      className="btn btn-primary btn-sm"
      onClick={() => navigate("/admin/newproduct")}
    >
      +
    </button>
  );

  return (
    <CardWrapper title="Dashboard" maxWidth="900px" action={action}>
      <table className="table w-full text-center">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan="4" className="py-20">
                <span className="loading loading-ring loading-xl text-primary"></span>
              </td>
            </tr>
          ) : error ? (
            <tr>
              <td colSpan="4" className="py-20 text-error">
                {error}
              </td>
            </tr>
          ) : (
            pageItems.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.price} EGP</td>
                <td>{getCatName(product.categoryId)}</td>
                <td className="flex justify-center gap-4">
                  <button
                    className="text-primary font-medium"
                    onClick={() => navigate("/admin/edit/" + product.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-error font-medium"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </CardWrapper>
  );
}
