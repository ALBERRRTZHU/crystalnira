export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f5f1eb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: 500,
          padding: 20,
        }}
      >
        <h1
          style={{
            fontSize: 48,
            marginBottom: 20,
            letterSpacing: 2,
          }}
        >
          CrystalNira
        </h1>

        <p
          style={{
            fontSize: 18,
            color: "#555",
            marginBottom: 40,
            lineHeight: 1.6,
          }}
        >
          Discover your energy.  
          Find your crystal bracelet.
        </p>

        <button
          style={{
            padding: "14px 32px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: 999,
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Start Energy Analysis
        </button>
      </div>
    </main>
  );
}