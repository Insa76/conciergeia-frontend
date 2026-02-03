import { NavLink } from "react-router-dom";
import Logo from "../branding/Logo";

export default function Sidebar() {
  return (
    <aside className="sidebar">

      <Logo size={20} />

      <nav>

        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/pos">POS</NavLink>
        <NavLink to="/checkin">Check-in</NavLink>
        <NavLink to="/checkout">Checkout</NavLink>
        <NavLink to="/products">Productos</NavLink>
        <NavLink to="/users">Usuarios</NavLink>
        <NavLink to="/reports">Reportes</NavLink>
        <NavLink to="/tickets">Tickets</NavLink>

      </nav>

    </aside>
  );
}
