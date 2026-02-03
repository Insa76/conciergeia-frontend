import { useEffect, useState } from "react";
import api from "../../../api/api";

import { useToast } from "../../../components/ui/ToastProvider";
import Skeleton from "../../../components/ui/Skeleton";
import EmptyState from "../../../components/ui/EmptyState";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";

export default function UsersTable({ onEdit }) {
  const toast = useToast();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [confirmUser, setConfirmUser] = useState(null);

  /* =========================
     LOAD USERS
  ========================== */

  const load = async () => {
    setLoading(true);

    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch {
      toast.show("Error cargando usuarios", "error");
    }

    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  /* =========================
     TOGGLE ACTIVE
  ========================== */

  const toggleActive = async (u) => {
    // si se va a desactivar → confirmar
    if (u.active) {
      setConfirmUser(u);
      return;
    }

    await updateUser(u, true);
  };

  const updateUser = async (u, active) => {
    try {
      await api.put(`/users/${u.id}`, {
        ...u,
        active,
      });

      setUsers(
        users.map((x) =>
          x.id === u.id ? { ...x, active } : x
        )
      );

      toast.show(
        active ? "Usuario activado" : "Usuario desactivado",
        "info"
      );

    } catch {
      toast.show("Error actualizando usuario", "error");
    }
  };

  /* =========================
     UI STATES
  ========================== */

  if (loading) {
    return (
      <div className="users-table">
        <Skeleton height={60} />
        <Skeleton height={60} />
        <Skeleton height={60} />
      </div>
    );
  }

  if (!users.length) {
    return <EmptyState text="No hay usuarios creados" />;
  }

  /* =========================
     RENDER
  ========================== */

  return (
    <>
      <div className="users-table fade-in">
        {users.map((u) => (
          <div
            key={u.id}
            className={`row ${!u.active ? "inactive" : ""}`}
          >
            <div>
              <strong>{u.name}</strong>
              <div className="email">{u.email}</div>
            </div>

            <div className="role">{u.role}</div>

            <div className="actions">

              <button
                className="btn btn-primary"
                onClick={() => onEdit(u)}
              >
                Editar
              </button>

              <label style={{ display: "flex", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={u.active}
                  onChange={() => toggleActive(u)}
                />
                Activo
              </label>

            </div>
          </div>
        ))}
      </div>

      {/* Confirm dialog desactivar */}
      <ConfirmDialog
        open={!!confirmUser}
        text="¿Desactivar este usuario?"
        onConfirm={() => {
          updateUser(confirmUser, false);
          setConfirmUser(null);
        }}
        onCancel={() => setConfirmUser(null)}
      />
    </>
  );
}
