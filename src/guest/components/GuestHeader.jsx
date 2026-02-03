import { useNavigate } from "react-router-dom";

export default function GuestHeader({ title }) {

  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 20
      }}
    >
      <button
        onClick={() => navigate(-1)}
        className="kiosk-btn"
        style={{ padding: "6px 12px" }}
      >
        ← Volver
      </button>

      <h2 style={{ margin: 0 }}>{title}</h2>
    </div>
  );
}
