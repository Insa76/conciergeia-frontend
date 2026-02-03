import { useState } from "react";
import api from "../../../api/api";

export default function ProductModal({ product, onClose, onSaved }) {
  const [name, setName] = useState(product?.name || "");
  const [price, setPrice] = useState(product?.price || "");
  const [category, setCategory] = useState(product?.category || "");
  const [loading, setLoading] = useState(false);

  const save = async () => {
    if (!name || !price) return;

    setLoading(true);

    const payload = {
      name,
      price: Number(price),
      category
    };

    try {
      if (product) {
        await api.put(`/products/${product.id}`, payload);
      } else {
        await api.post("/products", payload);
      }

      onSaved();
    } catch (err) {
      alert("Error guardando producto");
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h3>
          {product ? "Editar producto" : "Nuevo producto"}
        </h3>

        {/* Nombre */}
        <input
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Precio */}
        <input
          placeholder="Precio"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* Categoría */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Sin categoría</option>
          <option value="Bar">Bar</option>
          <option value="Spa">Spa</option>
          <option value="Room Service">Room Service</option>
          <option value="Minibar">Minibar</option>
          <option value="Eventos">Eventos</option>
        </select>

        <div className="buttons">
          <button onClick={save} disabled={loading}>
            {loading ? "Guardando..." : "Guardar"}
          </button>

          <button className="cancel" onClick={onClose}>
            Cancelar
          </button>
        </div>

      </div>
    </div>
  );
}
