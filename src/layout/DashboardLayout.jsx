import Sidebar from "./Sidebar";
import Header from "./Header";
import "./layout.css";
import { Outlet } from "react-router-dom";
import AssistantWidget from "../components/assistant/AssistantWidget";

export default function DashboardLayout() {
  return (
    <div className="app-shell">

      <Sidebar />
      <AssistantWidget />

      <div className="main-area">
        <Header />

        <div className="page fade-in">
          <Outlet />
        </div>
      </div>

    </div>
  );
}
