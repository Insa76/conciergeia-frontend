export default function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <span className="title">{title}</span>
      <strong className="value">{value}</strong>
    </div>
  );
}
