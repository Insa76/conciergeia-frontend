export default function Logo({ size = 28 }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontWeight: 700,
        fontSize: size
      }}
    >
      <span
        style={{
          width: size,
          height: size,
          borderRadius: 8,
          background: "var(--primary)",
          display: "grid",
          placeItems: "center",
          color: "black",
          fontWeight: 900
        }}
      >
        C
      </span>

      Concierge
      <span style={{ color: "var(--primary)" }}>IA</span>
    </div>
  );
}
