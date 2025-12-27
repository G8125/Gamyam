import React from "react";
import "./ProductCard.css";

function ProductCard({ products, onEdit }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", marginTop: "1rem", gap: "1rem" }}>
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ccc",
            padding: "1rem",
            width: "200px",
            borderRadius: "5px",
          }}
        >
          <h3>{p.name}</h3>
          <p>Price: {p.price}</p>
          <p>Category: {p.category}</p>
          <p>Stock: {p.stock}</p>
          <p>{p.description}</p>
          <button onClick={() => onEdit(p)}>Edit</button>
        </div>
      ))}
    </div>
  );
}

export default ProductCard;
