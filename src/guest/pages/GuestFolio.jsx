import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/api";
import Skeleton from "../../components/ui/Skeleton";
import GuestHeader from "../components/GuestHeader";

export default function GuestFolio() {
  const { room } = useParams();

  const [items, setItems] = useState(null);

  useEffect(() => {
    api
      .get(`/guest/public/folio/${room}`)
      .then(r => setItems(r.data))
      .catch(() => setItems([]));
  }, [room]);

  const total =
    items?.reduce((a, b) => a + Number(b.total), 0) || 0;

  return (
    <div className="card">

      <GuestHeader title="Tu cuenta" />

      {/* loading */}
      {items === null && <Skeleton height={200} />}

      {/* vacío */}
      {items?.length === 0 && (
        <p>Sin consumos todavía</p>
      )}

      {/* lista */}
      {items?.map((i, idx) => (
        <div key={idx} className="row">
          {i.product_name} — ${i.total}
        </div>
      ))}

      {/* total */}
      {items && (
        <h3 style={{ marginTop: 20 }}>
          Total: ${total}
        </h3>
      )}

    </div>
  );
}
