import { Outlet } from "react-router-dom";
import "./kiosk.css";

export default function KioskLayout() {
  return (
    <div className="kiosk-shell">
      <Outlet />
    </div>
  );
}
