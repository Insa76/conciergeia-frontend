export default function InsightsCard({ insights }) {

  const list = insights || [];

  if (list.length === 0) {
    return (
      <div className="card">
        <h3>Insights IA</h3>
        <p style={{opacity:.6}}>Cargando...</p>
      </div>
    );
  }

  return (
    <div className="card">

      <h3>Insights IA</h3>

      {list.map((i, idx) => (
        <div key={idx} className="row">
          {i}
        </div>
      ))}

    </div>
  );
}
