import { useEffect, useState } from "react";
import api from "../../../api/api";
import CheckoutModal from "./CheckoutModal";

export default function GuestsList() {
  const [guests, setGuests] = useState([]);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    const { data } = await api.get("/guests/active");
    setGuests(data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="guests-grid">
      {guests.map((g) => (
        <div
          key={g.id}
          className="guest-card"
          onClick={() => setSelected(g)}
        >
          <strong>{g.name}</strong>
          <span>Habitación {g.room}</span>
          <small>{g.wristband_uid}</small>
        </div>
      ))}

      {selected && (
        <CheckoutModal
          guest={selected}
          onClose={() => setSelected(null)}
          onDone={() => {
            setSelected(null);
            load();
          }}
        />
      )}
    </div>
  );
}
