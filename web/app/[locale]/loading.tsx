export default function Loading() {
  return (
    <main
      aria-busy="true"
      style={{ maxWidth: 1440, margin: "auto", padding: "24px 40px" }}
    >
      <div
        style={{
          height: 40,
          width: 200,
          background: "#e8dfd4",
          borderRadius: 6,
          marginBottom: 52,
        }}
      />
      <div
        style={{
          height: 40,
          width: 300,
          background: "#e8dfd4",
          borderRadius: 6,
          marginBottom: 28,
        }}
      />
      <div
        style={{
          height: 42,
          background: "#e8dfd4",
          borderRadius: 6,
          marginBottom: 16,
        }}
      />
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          style={{
            height: 74,
            background: "#fffcf8",
            borderBottom: "1px solid #ddd3c8",
          }}
        />
      ))}
    </main>
  );
}
