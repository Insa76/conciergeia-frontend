import { useParams } from "react-router-dom";
import { useState } from "react";
import api from "../../api/api";
import GuestHeader from "../components/GuestHeader";

export default function GuestRequests() {
  const { room } = useParams();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const send = async (type) => {
    if (loading) return;

    setLoading(true);
    setSuccess("");

    try {
      await api.post(`/tickets/room/${room}`, {
        type,
        description: type
      });

      setSuccess("Solicitud enviada 👍");
      setTimeout(() => setSuccess(""), 2500);
    } catch {
      setSuccess("Error enviando solicitud ❌");
    }

    setLoading(false);
  };

  return (
    <div className="card">

      {/* Header SIEMPRE arriba */}
      <GuestHeader title="Solicitudes" />

      {/* feedback moderno */}
      {success && (
        <div
          style={{
            marginBottom: 16,
            padding: 12,
            background: "#16a34a",
            color: "white",
            borderRadius: 12,
            textAlign: "center"
          }}
        >
          {success}
        </div>
      )}

      <div className="kiosk-grid">

        <button
          className="product-btn"
          disabled={loading}
          onClick={() => send("Toallas")}
        >
          🧺 Toallas
        </button>

        <button
          className="product-btn"
          disabled={loading}
          onClick={() => send("Limpieza")}
        >
          🧹 Limpieza
        </button>

        <button
          className="product-btn"
          disabled={loading}
          onClick={() => send("Aire acondicionado")}
        >
          ❄️ Aire
        </button>

        <button
          className="product-btn"
          disabled={loading}
          onClick={() => send("Electricidad")}
        >
          💡 Luz
        </button>

      </div>

    </div>
  );
}
