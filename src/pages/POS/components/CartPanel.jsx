import { useState } from "react";
import api from "../../../api/api";

import SuccessOverlay from "./SuccessOverlay";

import { useToast } from "../../../components/ui/ToastProvider";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import EmptyState from "../../../components/ui/EmptyState";

export default function CartPanel({ items, setItems, guest }) {
  const toast = useToast();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const total = items.reduce((a, i) => a + i.price * i.qty, 0);

  /* =========================
     acciones carrito
  ========================== */

  const removeItem = (index) => {
    const copy = [...items];
    copy.splice(index, 1);
    setItems(copy);
  };

  const clearCart = () => {
    if (!items.length) return;
    setConfirmOpen(true);
  };

  const confirmCancel = () => {
    setItems([]);
    setConfirmOpen(false);
    toast.show("Venta cancelada", "info");
  };

  /* =========================
     cobrar
  ========================== */

  const charge = async () => {
    if (!items.length) return;
    if (!guest) {
      toast.show("Escaneá una pulsera primero", "error");
      return;
    }

    setLoading(true);

    try {
      await api.post("/pos/charge", {
        guest_id: guest.id,
        items
      });

      setItems([]);

      // overlay visual grande
      setSuccess(true);
      setTimeout(() => setSuccess(false), 1200);

      toast.show("Pago registrado");
    } catch (err) {
      toast.show("Error cobrando", "error");
    }

    setLoading(false);
  };

  return (
    <>
      {/* overlay éxito grande */}
      <SuccessOverlay show={success} />

      {/* confirm cancelar */}
      <ConfirmDialog
        open={confirmOpen}
        text="¿Cancelar venta actual?"
        onConfirm={confirmCancel}
        onCancel={() => setConfirmOpen(false)}
      />

      <div className="cart-panel">

        <h3>Carrito</h3>

        {/* ======================
            ITEMS
        ====================== */}
        <div className="cart-items">
          {items.map((i, idx) => (
            <div key={idx} className="cart-row">

              <span>
                {i.name} x{i.qty}
              </span>

              <strong>
                ${(i.price * i.qty).toFixed(2)}
              </strong>

              <button
                className="remove-btn"
                onClick={() => removeItem(idx)}
              >
                ✕
              </button>

            </div>
          ))}

          {!items.length && (
            <EmptyState text="Sin productos agregados" />
          )}
        </div>

        {/* ======================
            FOOTER
        ====================== */}
        <div className="cart-footer">

          <div className="total">
            Total: ${total.toFixed(2)}
          </div>

          <button
            className="charge-btn"
            onClick={charge}
            disabled={loading}
          >
            {loading ? "Cobrando..." : "CÓBRAR"}
          </button>

          <button
            className="cancel-btn"
            onClick={clearCart}
          >
            Cancelar venta
          </button>

        </div>

      </div>
    </>
  );
}
