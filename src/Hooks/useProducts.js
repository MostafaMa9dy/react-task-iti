import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { toast } from "react-hot-toast";
import api from "../api/config";

export function useProducts() {
  const [items, setitems] = useState([]);
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productError, setProductError] = useState(null);
  const [categoryError, setCategoryError] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const config = { timeout: 5000 };

    api
      .get("/categories", config)
      .then((res) => {
        setCategory(
          res.data.map((categoryItem) => ({
            Id: Number(categoryItem.id),
            Name: categoryItem.name,
          }))
        );
        setCategoryError(null);
        setLoading(false);
      })
      .catch((msg) => {
        setCategoryError(msg.message);
        toast.error(msg.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const config = { timeout: 5000 };

    api
      .get("/products", config)
      .then((res) => {
        setitems((prevItems) => {
          return res.data.map((product) => {
            const existing = prevItems.find((oldItem) => oldItem.Id === Number(product.id));
            return {
              Id: Number(product.id),
              Name: product.name,
              Price: product.price,
              Count: existing ? existing.Count : product.count,
              CategoryID: Number(product.categoryId),
              IsInCart: existing ? existing.IsInCart : product.isInCart,
            };
          });
        });
        setProductError(null);
      })
      .catch((msg) => {
        setProductError(msg.message);
        toast.error(msg.message);
      });
  }, [location.pathname]);

  return { items, setitems, category, loading, productError, categoryError };
}
