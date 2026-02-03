import { useEffect, useState } from "react";
import api from "../../../api/api";

export default function ActiveGuestsList() {
  const [guests, setGuests] = useState([]);

  useEffect(() => {
    api.get("/guests/active").then(res => setGuests(res.data));
  }, []);

  return (
    <div className="guest-list">
      <h3>Huéspedes activos</h3>

      {guests.map(g => (
        <div key={g.id} className="guest-item">
          <div>
            <strong>{g.name}</strong>
            <span> Hab {g.room}</span>
          </div>

          <span className="uid">{g.wristband_uid}</span>
        </div>
      ))}
    </div>
  );
}
