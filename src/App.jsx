import { useState, useEffect, useMemo } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import ProductList from "./Products/ProductList";
import ProductCard from "./Products/ProductCard";
import ProductForm from "./Products/ProductForm";
import productsData from "./Products/products.json";
import "./App.css";

function App() {
  const [products, setProducts] = useState(productsData);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const navigate = useNavigate();

  const [debouncedSearch, setDebouncedSearch] = useState(search);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [products, debouncedSearch]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSave = (product) => {
    if (product.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? product : p))
      );
    } else {
      setProducts((prev) => [...prev, { ...product, id: Date.now() }]);
    }
    navigate(-1); 
  };

  return (
    <div className="container">
      <h1>Product Management</h1>

      <div style={{ position: "relative", width: "100%", marginBottom: "1rem" }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
            className="search-input"
        />
       
      </div>

      <div className="Buttonscontainer">
        <button onClick={() => navigate("/list")}>List View</button>
        <button onClick={() => navigate("/cards")}>Card View</button>
        <button onClick={() => navigate("/add")}>Add Product</button>
      </div>

      <div className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/list" replace />} />
          <Route
            path="/list"
            element={
              <ProductList
                products={paginatedProducts}
                onEdit={(p) => navigate("/add", { state: { product: p } })}
              />
            }
          />
          <Route
            path="/cards"
            element={
              <ProductCard
                products={paginatedProducts}
                onEdit={(p) => navigate("/add", { state: { product: p } })}
              />
            }
          />
          <Route
            path="/add"
            element={
              <ProductForm
                product={{}}
                onSave={handleSave}
                onCancel={() => navigate(-1)}
              />
            }
          />
        </Routes>
      </div>

      <div className="pagination" style={{ marginTop: "1rem" }}>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          Prev
        </button>
        <span style={{ margin: "0 1rem" }}>
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
