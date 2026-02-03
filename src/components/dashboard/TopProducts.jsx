export default function TopProducts({ orders }) {
  const map = {};

  orders.forEach(o => {
    o.items?.forEach(i => {
      map[i.product_name] = (map[i.product_name] || 0) + i.qty;
    });
  });

  const top = Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="card">
      <h3>Top productos</h3>

      {top.map(([name, qty]) => (
        <div key={name} className="row">
          <span>{name}</span>
          <strong>{qty}</strong>
        </div>
      ))}
    </div>
  );
}
