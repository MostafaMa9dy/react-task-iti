import { useEffect, useState } from "react";
import Pagination from "../Components/Pagination";

export default function Home({
  items,
  category,
  selectedCategory,
  setSelectedCategory,
  HandleCartToggle,
  loading,
  productError,
  categoryError,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => setCurrentPage(1), [selectedCategory]);

  const filtered =
    selectedCategory === 0
      ? items
      : items.filter((product) => product.CategoryID === selectedCategory);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const pageItems = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="flex justify-center items-start gap-6 p-10">
      <div className="w-48 border rounded-xl bg-base-100 overflow-hidden shadow-sm">
        <div className="p-3 bg-base-200 border-b font-bold text-center text-primary">
          Categories
        </div>
        <ul className="menu p-2">
          {categoryError ? (
            <li className="text-error text-xs p-2">{categoryError}</li>
          ) : (
            <>
              <li>
                <button
                  onClick={() => setSelectedCategory(0)}
                  className={
                    selectedCategory === 0 ? "bg-primary text-white" : ""
                  }
                >
                  All
                </button>
              </li>
              {category.map((categoryItem) => (
                <li key={categoryItem.Id}>
                  <button
                    onClick={() => setSelectedCategory(categoryItem.Id)}
                    className={
                      selectedCategory === categoryItem.Id ? "bg-primary text-white" : ""
                    }
                  >
                    {categoryItem.Name}
                  </button>
                </li>
              ))}
            </>
          )}
        </ul>
      </div>

      <div className="flex-1 max-w-2xl border rounded-xl bg-base-100 overflow-hidden shadow-sm">
        <div className="p-4 bg-base-200 border-b text-center font-bold text-primary text-xl">
          Menu
        </div>
        <table className="table w-full text-center">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Cart</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="3" className="py-20">
                  <span className="loading loading-ring loading-xl text-primary"></span>
                </td>
              </tr>
            ) : productError ? (
              <tr>
                <td colSpan="3" className="py-20 text-error">
                  {productError}
                </td>
              </tr>
            ) : pageItems.length > 0 ? (
              pageItems.map((product) => (
                <tr key={product.Id}>
                  <td>{product.Name}</td>
                  <td>{product.Price} EGP</td>
                  <td>
                    <button
                      onClick={() => HandleCartToggle(product.Id)}
                      className={`btn  btn-circle btn-sm ${product.IsInCart ? "text-primary" : ""}`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill={product.IsInCart ? "currentColor" : "none"}
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="py-10 opacity-50">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
