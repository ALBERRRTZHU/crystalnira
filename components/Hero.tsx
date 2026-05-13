export default function Hero() {
  return (
    <section
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "80px 20px",
      }}
    >
      <div style={{ maxWidth: 900 }}>
        <p
          style={{
            letterSpacing: 6,
            fontSize: 12,
            color: "#777",
            marginBottom: 24,
          }}
        >
          FIVE ELEMENT ENERGY JEWELRY
        </p>

        <h1
          style={{
            fontSize: 92,
            lineHeight: 0.95,
            marginBottom: 30,
            fontWeight: 600,
          }}
        >
          Discover
          <br />
          Your Element
        </h1>

        <p
          style={{
            maxWidth: 720,
            margin: "0 auto",
            fontSize: 22,
            lineHeight: 1.8,
            color: "#555",
          }}
        >
          Enter your birth information to explore your
          five-element energy, then choose crystal beads
          designed around your personal balance.
        </p>
      </div>
    </section>
  );
}