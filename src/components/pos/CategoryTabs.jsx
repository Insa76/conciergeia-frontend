export default function CategoryTabs({ categories, active, setActive }) {
  return (
    <div className="categories">
      <button
        className={!active ? "active" : ""}
        onClick={() => setActive(null)}
      >
        Todos
      </button>

      {categories.map((c) => (
        <button
          key={c}
          className={active === c ? "active" : ""}
          onClick={() => setActive(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
