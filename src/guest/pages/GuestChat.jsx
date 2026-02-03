import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/api";
import GuestHeader from "../components/GuestHeader";

export default function GuestChat() {

  const { room } = useParams();

  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState("");

  const bottomRef = useRef(null);

  /* ===== cargar mensajes ===== */
  const load = () => {
    api.get(`/chat/room/${room}`).then(r => setMsgs(r.data));
  };

  useEffect(() => {
    load();

    const i = setInterval(load, 3000);

    return () => clearInterval(i);
  }, [room]);

  /* ===== autoscroll ===== */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  /* ===== enviar ===== */
  const send = async () => {
    if (!text.trim()) return;

    await api.post(`/chat/room/${room}`, { text });

    setText("");
    load();
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh"
      }}
    >

      <GuestHeader title="Concierge" />

      {/* mensajes */}
      <div
        style={{
          flex: 1,
          overflow: "auto",
          padding: 10
        }}
      >
        {msgs.map(m => (
          <div
            key={m.id}
            style={{
              display: "flex",
              justifyContent:
                m.sender === "guest" ? "flex-end" : "flex-start",
              marginBottom: 8
            }}
          >
            <div
              style={{
                background:
                  m.sender === "guest" ? "#2563eb" : "#334155",
                color: "white",
                padding: "8px 12px",
                borderRadius: 12,
                maxWidth: "75%"
              }}
            >
              {m.text}
            </div>
          </div>
        ))}

        <div ref={bottomRef} />
      </div>

      {/* input sticky */}
      <div
        style={{
          display: "flex",
          gap: 8,
          padding: 10,
          borderTop: "1px solid #222"
        }}
      >
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Escribí tu mensaje..."
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 8
          }}
        />

        <button
          onClick={send}
          className="kiosk-btn"
        >
          Enviar
        </button>
      </div>

    </div>
  );
}
