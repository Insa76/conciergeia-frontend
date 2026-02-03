import { useParams } from "react-router-dom";
import api from "../../api/api";
import GuestHeader from "../components/GuestHeader";

export default function GuestServices() {

  const { room } = useParams();

  const send = async (type) => {
    try {
      await api.post(`/tickets/room/${room}`, {
        type,
        description: type
      });

      alert("Solicitud enviada 👍");
    } catch {
      alert("Error enviando solicitud");
    }
  };

  return (
    <div className="card">

      <GuestHeader title="Servicios" />

      <div className="kiosk-grid">

        <button
          className="product-btn"
          onClick={() => send("Toallas")}
        >
          🧺
          <span>Toallas</span>
        </button>

        <button
          className="product-btn"
          onClick={() => send("Room service")}
        >
          🍽
          <span>Room service</span>
        </button>

        <button
          className="product-btn"
          onClick={() => send("Limpieza")}
        >
          🧹
          <span>Limpieza</span>
        </button>

        <button
          className="product-btn"
          onClick={() => send("Mantenimiento")}
        >
          🔧
          <span>Mantenimiento</span>
        </button>

      </div>

    </div>
  );
}
