import { useState } from "react";
import ProductTable from "./components/ProductTable";
import ProductModal from "./components/ProductModal";
import "./Products.css";

export default function ProductsPage() {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => setRefreshKey(k => k + 1);

  return (
    <div className="products-page">

      <div className="topbar">
        <h2>Productos</h2>

        <button
          className="add-btn"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          + Nuevo producto
        </button>
      </div>

      <ProductTable
        key={refreshKey}
        onEdit={(p) => {
          setEditing(p);
          setOpen(true);
        }}
      />

      {open && (
        <ProductModal
          product={editing}
          onClose={() => setOpen(false)}
          onSaved={() => {
            refresh();
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
