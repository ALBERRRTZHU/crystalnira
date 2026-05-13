export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f1eb",
        color: "#111",
        fontFamily: "sans-serif",
      }}
    >
      {/* HERO */}
      <section
        style={{
          padding: "120px 20px",
          textAlign: "center",
          maxWidth: 900,
          margin: "0 auto",
        }}
      >
        <p
          style={{
            letterSpacing: 4,
            fontSize: 12,
            marginBottom: 20,
            color: "#666",
          }}
        >
          CRYSTALNIRA
        </p>

        <h1
          style={{
            fontSize: 72,
            lineHeight: 1,
            marginBottom: 24,
          }}
        >
          Discover
          <br />
          Your Energy
        </h1>

        <p
          style={{
            fontSize: 20,
            color: "#555",
            maxWidth: 600,
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          Personalized crystal bracelets designed around
          your emotional energy and inner balance.
        </p>

        <button
          style={{
            marginTop: 40,
            padding: "16px 36px",
            borderRadius: 999,
            border: "none",
            background: "#111",
            color: "white",
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Start Energy Analysis
        </button>
      </section>

      {/* PRODUCTS */}
      <section
        style={{
          padding: "40px 20px 120px",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontSize: 36,
            marginBottom: 40,
            textAlign: "center",
          }}
        >
          Signature Bracelets
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}
        >
          {[
            {
              name: "Obsidian Flow",
              price: "$59",
              color: "#1a1a1a",
            },
            {
              name: "Amethyst Dream",
              price: "$69",
              color: "#7c5cff",
            },
            {
              name: "Moon Quartz",
              price: "$79",
              color: "#d9d9d9",
            },
          ].map((item) => (
            <div
              key={item.name}
              style={{
                background: "white",
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  height: 260,
                  background: item.color,
                }}
              />

              <div style={{ padding: 24 }}>
                <h3
                  style={{
                    fontSize: 24,
                    marginBottom: 10,
                  }}
                >
                  {item.name}
                </h3>

                <p
                  style={{
                    color: "#666",
                    marginBottom: 20,
                  }}
                >
                  Energy-balanced crystal bracelet.
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <strong>{item.price}</strong>

                  <button
                    style={{
                      padding: "10px 18px",
                      borderRadius: 999,
                      border: "none",
                      background: "#111",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}