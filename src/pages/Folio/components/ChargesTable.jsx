export default function ChargesTable({ orders }) {
  if (!orders.length) {
    return (
      <div className="empty">
        Sin consumos registrados
      </div>
    );
  }

  return (
    <div className="charges-table">
      {orders.map((o) => (
        <div key={o.id} className="row">
          <div>
            <strong>{o.product_name || "Consumo"}</strong>
            <small>
              {new Date(o.created_at).toLocaleString()}
            </small>
          </div>

          <div className="price">
            ${Number(o.total).toFixed(2)}
          </div>
        </div>
      ))}
    </div>
  );
}
