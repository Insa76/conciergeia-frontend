import { Outlet } from "react-router-dom";

export default function GuestLayout() {
  return (
    <div style={{
      minHeight: "100vh",
      padding: 20,
      background: "var(--bg-main)"
    }}>
      <Outlet />
    </div>
  );
}
