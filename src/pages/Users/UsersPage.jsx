import { useState } from "react";
import UsersTable from "./components/UserTable.jsx";
import UserModal from "./components/UserModal.jsx";
import "./Users.css";

export default function UsersPage() {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="users-page">
      <div className="topbar">
        <h2>Usuarios</h2>
        <button
          className="add-btn"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          + Nuevo usuario
        </button>
      </div>

      <UsersTable
        key={refresh}
        onEdit={(user) => {
          setEditing(user);
          setOpen(true);
        }}
      />

      {open && (
        <UserModal
          user={editing}
          onClose={() => setOpen(false)}
          onSaved={() => {
            setRefresh((r) => r + 1);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
