export default function SmartStatsGrid({ stats }) {

  const safe = stats || {};

  const revenue = Number(safe.revenue || 0);
  const guests = Number(safe.guests || 0);
  const orders = Number(safe.orders || 0);
  const conversion = Number(safe.conversion || 0);

  return (
    <div className="grid grid-cols-4 gap-4">

      <div className="card">
        <span>Ingresos</span>
        <strong>${revenue.toFixed(2)}</strong>
      </div>

      <div className="card">
        <span>Huéspedes</span>
        <strong>{guests}</strong>
      </div>

      <div className="card">
        <span>Órdenes</span>
        <strong>{orders}</strong>
      </div>

      <div className="card">
        <span>Conversión</span>
        <strong>{conversion.toFixed(1)}%</strong>
      </div>

    </div>
  );
}
