import { useState } from "react";
import { Route, Routes } from "react-router";
import { Toaster } from "react-hot-toast";

import { useProducts } from "./Hooks/useProducts";
import { useCart } from "./Hooks/useCart";

import Cart from "./Pages/Cart";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About/About";
import Error404 from "./Pages/Error404";
import AboutUser from "./Pages/About/AboutUser";
import AboutCompany from "./Pages/About/AboutCompany";
import Admin from "./Pages/Admin/Admin";
import NewProduct from "./Pages/Admin/NewProduct";
import EditProduct from "./Pages/Admin/EditProduct";

function App() {
  const [selectedCategory, setSelectedCategory] = useState(0);

  const { items, setitems, category, loading, productError, categoryError } = useProducts();
  
  const { 
    HandleIncrement, 
    HandleDecrement, 
    HandleDelete, 
    HandleReset, 
    HandleCartToggle, 
    totalCount 
  } = useCart(items, setitems);

  return (
    <>
      <Toaster position="top-right" />
      <Navbar totalCount={totalCount} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              {...{
                items,
                category,
                HandleCartToggle,
                selectedCategory,
                setSelectedCategory,
                loading,
                productError,
                categoryError,
              }}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              {...{
                items,
                HandleIncrement,
                HandleDecrement,
                HandleReset,
                HandleDelete,
              }}
            />
          }
        />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/newproduct" element={<NewProduct />} />
        <Route path="/admin/edit/:id" element={<EditProduct />} />
        <Route path="/about" element={<About />}>
          <Route path="user" element={<AboutUser />} />
          <Route path="company" element={<AboutCompany />} />
        </Route>
        <Route path="*" element={<Error404 />} />
      </Routes>
    </>
  );
}

export default App;
