import { useState } from "react";
import api from "../../api/api";
import GuestForm from "./components/GuestForm";
import ActiveGuestsList from "./components/ActiveGuestsList";
import "./Checkin.css";

export default function CheckinPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCreated = () => {
    setRefreshKey(k => k + 1);
  };

  return (
    <div className="checkin-layout">

      <div className="left">
        <GuestForm onCreated={handleCreated} />
      </div>

      <div className="right">
        <ActiveGuestsList key={refreshKey} />
      </div>
    </div>
  );
}
