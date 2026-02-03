export default function RecentTransactions({ orders }) {
  return (
    <div className="card">
      <h3>Últimas transacciones</h3>

      {orders.slice(0, 6).map(o => (
        <div key={o.id} className="row">
          <span>Hab {o.room || "-"}</span>
          <strong>${o.total}</strong>
        </div>
      ))}
    </div>
  );
}
