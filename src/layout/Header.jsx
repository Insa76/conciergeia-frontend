import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="header">

      <div className="title">
        Panel de administración
      </div>

      <div className="user-box">
        <span>{user?.name}</span>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Salir
        </button>
      </div>

    </header>
  );
}
