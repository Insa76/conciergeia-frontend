import { Link, useParams } from "react-router-dom";
import OffersList from "../components/OffersList";

export default function GuestHome() {
  const { room } = useParams();

  return (
    <div className="kiosk-grid">
      <OffersList room={room} />

      <Link to={`/g/${room}/folio`} className="product-btn">
        🧾 Ver cuenta
      </Link>

      <Link to={`/g/${room}/services`} className="product-btn">
        🛎 Pedir servicio
      </Link>

      <Link to={`/g/${room}/chat`} className="product-btn">
        💬 Concierge
      </Link>

      <Link to={`/g/${room}/concierge`} className="product-btn">
        🤖 Concierge IA
      </Link>

      <Link to={`/g/${room}/requests`} className="product-btn">
        🛠 Solicitar mantenimiento
      </Link>
    </div>
  );
}
