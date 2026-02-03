export default function SuccessOverlay({ show }) {
  if (!show) return null;

  return (
    <div className="success-overlay">
      <div className="success-box">
        ✅
        <h2>Pago registrado</h2>
      </div>
    </div>
  );
}
