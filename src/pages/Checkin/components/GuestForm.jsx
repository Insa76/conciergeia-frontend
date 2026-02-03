import { useState } from "react";
import WristbandScanner from "../../../components/pos/WristbandScanner";
import api from "../../../api/api";

export default function GuestForm({ onCreated }) {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");
  const [uid, setUID] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!name || !room || !uid) {
      alert("Completar todos los campos");
      return;
    }

    setLoading(true);

    try {
      const { data } = await api.post("/guests", {
        name,
        room,
        wristband_uid: uid,
        check_in: new Date()
      });

      await api.post("/wristbands/assign", {
        uid,
        guestId: data.id
      });

      alert("Check-in OK ✅");

      setName("");
      setRoom("");
      setUID(null);

      onCreated();
    } catch (e) {
      alert("Error creando huésped");
    }

    setLoading(false);
  };

  return (
    <div className="guest-form">

      <h2>Nuevo Check-in</h2>

      <input
        className="big-input"
        placeholder="Nombre huésped"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="big-input"
        placeholder="Habitación"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />

      <WristbandScanner uid={uid} setUID={setUID} />

      <button className="big-btn" onClick={submit} disabled={loading}>
        {loading ? "Guardando..." : "ASIGNAR PULSERA"}
      </button>

    </div>
  );
}
