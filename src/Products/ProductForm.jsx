import React, { useState, useEffect } from "react";
import "./ProductForm.css";

function ProductForm({ product, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) setForm(product);
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    let errs = {};
    if (!form.name) errs.name = "Name is required";
    if (!form.price || isNaN(form.price)) errs.price = "Valid price required";
    if (!form.category) errs.category = "Category is required";
    if (form.stock && isNaN(form.stock)) errs.stock = "Stock must be a number";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: "1px solid #ccc", padding: "1rem", marginTop: "1rem" }}>
      <h3>{form.id ? "Edit Product" : "Add Product"}</h3>
      <div>
        <label>Name:</label>
        <input name="name" value={form.name} onChange={handleChange} />
        {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}
      </div>
      <div>
        <label>Price:</label>
        <input name="price" value={form.price} onChange={handleChange} />
        {errors.price && <span style={{ color: "red" }}>{errors.price}</span>}
      </div>
      <div>
        <label>Category:</label>
        <input name="category" value={form.category} onChange={handleChange} />
        {errors.category && <span style={{ color: "red" }}>{errors.category}</span>}
      </div>
      <div>
        <label>Stock:</label>
        <input name="stock" value={form.stock} onChange={handleChange} />
        {errors.stock && <span style={{ color: "red" }}>{errors.stock}</span>}
      </div>
      <div>
        <label>Description:</label>
        <textarea name="description" value={form.description} onChange={handleChange}></textarea>
      </div>
      <button type="submit">{form.id ? "Update" : "Add"}</button>
      <button type="button" onClick={onCancel} style={{ marginLeft: "1rem" }}>Cancel</button>
    </form>
  );
}

export default ProductForm;
