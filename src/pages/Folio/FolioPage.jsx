import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/api";
import GuestHeader from "./components/GuestHeader";
import ChargesTable from "./components/ChargesTable";
import "./Folio.css";

export default function FolioPage() {
  const { guestId } = useParams();
  const navigate = useNavigate();

  const [guest, setGuest] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);

    const [g, o] = await Promise.all([
      api.get(`/guests/${guestId}`),
      api.get(`/pos/guest/${guestId}`)
    ]);

    setGuest(g.data);
    setOrders(o.data);

    setLoading(false);
  };

  const total = orders.reduce((acc, o) => acc + Number(o.total), 0);

  const checkout = async () => {
    await api.post(`/guests/${guestId}/checkout`);
    navigate("/checkout");
  };

  if (loading) return <div className="folio-loading">Cargando...</div>;

  return (
    <div className="folio-page">

      <GuestHeader guest={guest} />

      <ChargesTable orders={orders} />

      <div className="folio-summary">
        <div className="total">
          Total: ${total.toFixed(2)}
        </div>

        <div className="actions">
          <button onClick={() => navigate(-1)}>
            Volver
          </button>

          <button
            className="checkout-btn"
            onClick={checkout}
          >
            Confirmar Checkout
          </button>
        </div>
      </div>

    </div>
  );
}
