import { useEffect, useState } from "react";
import api from "../../../api/api";

import { useToast } from "../../../components/ui/ToastProvider";
import Skeleton from "../../../components/ui/Skeleton";
import EmptyState from "../../../components/ui/EmptyState";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";

export default function ProductTable({ onEdit }) {
  const toast = useToast();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmProduct, setConfirmProduct] = useState(null);

  /* =========================
     load productos
  ========================== */

  const load = async () => {
    setLoading(true);

    const res = await api.get("/products");

    setProducts(res.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  /* =========================
     activar / desactivar
  ========================== */

  const toggleActive = async (p) => {
    await api.put(`/products/${p.id}`, {
      ...p,
      active: !p.active,
    });

    setProducts((prev) =>
      prev.map((x) =>
        x.id === p.id ? { ...x, active: !x.active } : x
      )
    );

    toast.show(
      p.active ? "Producto desactivado" : "Producto activado",
      "info"
    );

    setConfirmProduct(null);
  };

  /* =========================
     render
  ========================== */

  if (loading) {
    return (
      <div className="product-table">
        <Skeleton height={50} />
        <Skeleton height={50} />
        <Skeleton height={50} />
      </div>
    );
  }

  if (!products.length) {
    return <EmptyState text="No hay productos cargados" />;
  }

  return (
    <>
      <div className="product-table card fade-in">

        {products.map((p) => (
          <div
            key={p.id}
            className={`row ${!p.active ? "inactive" : ""}`}
          >

            <div className="name">
              <strong>{p.name}</strong>
              {p.category && (
                <small style={{ opacity: 0.6, marginLeft: 8 }}>
                  {p.category}
                </small>
              )}
            </div>

            <div className="price">
              ${Number(p.price).toFixed(2)}
            </div>

            <div className="actions">

              <button
                className="btn btn-primary"
                onClick={() => onEdit(p)}
              >
                Editar
              </button>

              <button
                className="btn btn-danger"
                onClick={() => setConfirmProduct(p)}
              >
                {p.active ? "Desactivar" : "Activar"}
              </button>

            </div>

          </div>
        ))}
      </div>

      {/* Confirm dialog */}
      <ConfirmDialog
        open={!!confirmProduct}
        text={
          confirmProduct?.active
            ? "¿Desactivar producto?"
            : "¿Activar producto?"
        }
        onConfirm={() => toggleActive(confirmProduct)}
        onCancel={() => setConfirmProduct(null)}
      />
    </>
  );
}
