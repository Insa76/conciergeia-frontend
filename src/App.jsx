import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./layout/ProtectedRoute";
import DashboardLayout from "./layout/DashboardLayout";
import Splash from "./branding/Splash";

/* Pages */
import Login from "./pages/Login/login.jsx";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import POSPage from "./pages/POS/POSPage";
import CheckinPage from "./pages/Checkin/CheckinPage";
import ProductsPage from "./pages/Products/ProductsPage";
import UsersPage from "./pages/Users/UsersPage";
import SettingsPage from "./pages/Settings/SettingsPage";
import FolioPage from "./pages/Folio/FolioPage";
import CheckoutPage from "./pages/Checkout/CheckoutPage";
import TicketsPage from "./pages/Tickets/TicketsPage";
import ReportsPage from "./pages/Reports/ReportsPage";
import NotFound from "./pages/NotFound";

/* Guest */
import GuestLayout from "./guest/GuestLayout";
import GuestHome from "./guest/pages/GuestHome";
import GuestFolio from "./guest/pages/GuestFolio";
import GuestServices from "./guest/pages/GuestServices";
import GuestConcierge from "./guest/pages/GuestConcierge";
import GuestRequests from "./guest/pages/GuestRequests";
import GuestChat from "./guest/pages/GuestChat";

import HousekeepingPage from "./pages/Housekeeping/HousekeepingPage";

export default function App() {

  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (booting) return <Splash />;

  return (
    <Routes>

      {/* ================= PUBLIC ================= */}
      <Route path="/login" element={<Login />} />


      {/* ================= GUEST (sin login) ================= */}
      <Route element={<GuestLayout />}>
        <Route path="/g/:room" element={<GuestHome />} />
        <Route path="/g/:room/folio" element={<GuestFolio />} />
        <Route path="/g/:room/services" element={<GuestServices />} />
        <Route path="/g/:room/chat" element={<GuestChat />} />
        <Route path="/g/:room/concierge" element={<GuestConcierge />} />
        <Route path="/g/:room/requests" element={<GuestRequests />} />
      </Route>


      {/* ================= STAFF (TODO con sidebar) ================= */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" />} />

        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/pos" element={<POSPage />} />
        <Route path="/checkin" element={<CheckinPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/tickets" element={<TicketsPage />} />
        <Route path="/folio/:guestId" element={<FolioPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="housekeeping" element={<HousekeepingPage />} />
      </Route>


      {/* ================= 404 ================= */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}
