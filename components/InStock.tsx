"use client";

const products = [
  {
    name: "Lavender Dream",
    price: "$79.00",
    image: "/amethyst.png",
    tag: "CALM · INTUITION",
  },
  {
    name: "Moon Quartz",
    price: "$89.00",
    image: "/moon.png",
    tag: "BALANCE · HEALING",
  },
  {
    name: "Obsidian Flow",
    price: "$69.00",
    image: "/obsidian.png",
    tag: "PROTECTION · GROUNDING",
  },
];

export default function InStock() {
  return (
    <section
      style={{
        padding: "120px 70px 100px",
        background:
          "linear-gradient(180deg,#fbf8f3 0%,#f4eadf 100%)",
        borderTop: "1px solid rgba(180,140,80,0.16)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.55fr 1.45fr",
          gap: 56,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              width: 80,
              height: 1,
              background: "#b98236",
              marginBottom: 24,
            }}
          />

          <p
            style={{
              letterSpacing: 5,
              fontSize: 13,
              color: "#8c6a3a",
              marginBottom: 24,
            }}
          >
            PART 3 · READY TO SHIP
          </p>

          <h2
            style={{
              fontFamily: "serif",
              fontSize: "clamp(64px,7vw,112px)",
              lineHeight: 0.92,
              letterSpacing: 5,
              color: "#a47432",
              fontWeight: 400,
              margin: 0,
            }}
          >
            IN
            <br />
            STOCK
          </h2>

          <p
            style={{
              marginTop: 30,
              fontSize: 19,
              lineHeight: 1.9,
              color: "#3b352f",
              maxWidth: 380,
            }}
          >
            Hand-selected crystal bracelets, cleansed and prepared for your
            daily energy ritual.
          </p>

          <button
            style={{
              marginTop: 38,
              padding: "18px 38px",
              borderRadius: 999,
              border: "none",
              background: "linear-gradient(135deg,#b98236,#d7ad65)",
              color: "white",
              fontSize: 14,
              letterSpacing: 2,
              cursor: "pointer",
              boxShadow: "0 18px 38px rgba(170,120,50,0.22)",
            }}
          >
            SHOP NOW →
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 28,
          }}
        >
          {products.map((item) => (
            <div
              key={item.name}
              style={{
                background: "rgba(255,255,255,0.78)",
                backdropFilter: "blur(18px)",
                border: "1px solid rgba(255,255,255,0.85)",
                borderRadius: 22,
                overflow: "hidden",
                boxShadow: "0 28px 70px rgba(120,90,50,0.1)",
              }}
            >
              <div
                style={{
                  padding: 14,
                  background:
                    "linear-gradient(180deg,rgba(255,255,255,0.75),rgba(255,255,255,0.2))",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: 310,
                    objectFit: "cover",
                    borderRadius: 16,
                    display: "block",
                  }}
                />
              </div>

              <div style={{ padding: 22 }}>
                <p
                  style={{
                    fontSize: 11,
                    letterSpacing: 2,
                    color: "#a47432",
                    marginBottom: 10,
                  }}
                >
                  {item.tag}
                </p>

                <div
                  style={{
                    fontFamily: "serif",
                    fontSize: 27,
                    color: "#3b352f",
                    marginBottom: 12,
                  }}
                >
                  {item.name}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ color: "#4a4138" }}>{item.price}</span>

                  <button
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      border: "1px solid rgba(160,110,50,0.3)",
                      background: "rgba(255,255,255,0.75)",
                      color: "#a47432",
                      cursor: "pointer",
                      fontSize: 18,
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: 44,
          textAlign: "center",
          color: "#c09a5a",
          letterSpacing: 10,
          fontSize: 14,
        }}
      >
        ● ○ ○ ○
      </div>
    </section>
  );
}