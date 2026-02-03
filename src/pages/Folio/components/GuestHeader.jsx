export default function GuestHeader({ guest }) {
  return (
    <div className="guest-header">
      <h2>{guest.name}</h2>
      <div className="meta">
        <span>Habitación: {guest.room}</span>
        <span>Pulsera: {guest.wristband_uid || "-"}</span>
      </div>
    </div>
  );
}
