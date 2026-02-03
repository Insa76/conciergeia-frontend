import { useNavigate } from "react-router-dom";

export default function StaffHeader({ title }) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20
      }}
    >
      <button
        onClick={() => navigate("/dashboard")}
        className="kiosk-btn"
      >
        🏠 Inicio
      </button>

      <h2 style={{ margin: 0 }}>{title}</h2>
    </div>
  );
}
