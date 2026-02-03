import { useEffect, useState } from "react";
import api from "../../../api/api";

export default function CheckoutModal({ guest, onClose, onDone }) {
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get(`/pos/guest/${guest.id}`).then(res => {
      const sum = res.data.reduce((a, o) => a + Number(o.total), 0);
      setTotal(sum);
    });
  }, [guest]);

  const checkout = async () => {
    setLoading(true);

    await api.post(`/guests/${guest.id}/checkout`);

    onDone();
  };

  return (
    <div className="modal-overlay">
      <div className="modal big">

        <h3>Checkout</h3>

        <div className="info">
          <strong>{guest.name}</strong>
          <span>Hab {guest.room}</span>
        </div>

        <div className="total">
          Total consumido: ${total}
        </div>

        <button
          className="checkout-btn"
          onClick={checkout}
          disabled={loading}
        >
          {loading ? "Procesando..." : "CONFIRMAR CHECKOUT"}
        </button>

        <button className="cancel" onClick={onClose}>
          Cancelar
        </button>

      </div>
    </div>
  );
}
