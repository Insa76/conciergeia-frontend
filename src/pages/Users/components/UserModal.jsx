import { useState } from "react";
import api from "../../../api/api";

export default function UserModal({ user, onClose, onSaved }) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(user?.role || "staff");

  const save = async () => {
    if (!name || !email) return;

    if (user) {
      await api.put(`/users/${user.id}`, {
        name,
        email,
        role,
      });
    } else {
      await api.post("/users", {
        name,
        email,
        password,
        role,
      });
    }

    onSaved();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{user ? "Editar usuario" : "Nuevo usuario"}</h3>

        <input
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {!user && (
          <input
            placeholder="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        )}

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="admin">Admin</option>
          <option value="staff">Staff</option>
        </select>

        <div className="buttons">
          <button onClick={save}>Guardar</button>
          <button className="cancel" onClick={onClose}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
