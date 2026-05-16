"use client";

const crystals = [
  ["Amethyst", "#9d82c8"],
  ["Rose Quartz", "#eab8bd"],
  ["Clear Quartz", "#ddd8cf"],
  ["Citrine", "#d7a94a"],
  ["Moonstone", "#bcd4df"],
  ["Aquamarine", "#7fb9c9"],
  ["Labradorite", "#7d8595"],
  ["Smoky Quartz", "#9b7b5e"],
];

export default function DiySection() {
  return (
    <section
    className="gold-button"
      id="diy"
      style={{
        minHeight: 760,
        padding: "120px 70px",
        background:
          "radial-gradient(circle at 46% 48%, rgba(255,255,255,0.94), rgba(255,255,255,0.45) 36%, rgba(246,239,229,0.96) 72%), linear-gradient(180deg,#fbf8f3,#f2e8dc)",
        display: "grid",
        gridTemplateColumns: "0.75fr 1.1fr 0.65fr",
        gap: 44,
        alignItems: "center",
        borderTop: "1px solid rgba(180,140,80,0.18)",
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
          PART 2 · CUSTOM ENERGY BRACELET
        </p>

        <h2
          style={{
            fontFamily: "serif",
            fontSize: "clamp(64px, 7vw, 112px)",
            lineHeight: 0.92,
            letterSpacing: 5,
            color: "#a47432",
            fontWeight: 400,
            margin: 0,
          }}
        >
          DIY
          <br />
          BRACELET
        </h2>

        <p
          style={{
            marginTop: 30,
            fontSize: 19,
            lineHeight: 1.9,
            color: "#3b352f",
            maxWidth: 420,
          }}
        >
          Select crystals, balance your elements, and create a bracelet that
          feels deeply personal.
        </p>

        <button
          style={{
            marginTop: 38,
            padding: "18px 38px",
            borderRadius: 999,
            border: "1px solid rgba(176,124,52,0.55)",
            background: "rgba(255,255,255,0.48)",
            color: "#9a672d",
            fontSize: 14,
            letterSpacing: 2,
            cursor: "pointer",
            boxShadow: "0 18px 38px rgba(170,120,50,0.12)",
          }}
        >
          START CREATING →
        </button>

        <div
          style={{
            display: "flex",
            gap: 24,
            marginTop: 52,
            color: "#9a672d",
            fontSize: 11,
            letterSpacing: 2,
            flexWrap: "wrap",
          }}
        >
          <div>SELECT</div>
          <div>DESIGN</div>
          <div>PREVIEW</div>
          <div>HANDMADE</div>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          height: 620,
          display: "grid",
          placeItems: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 660,
            height: 660,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.92), rgba(255,255,255,0.25) 44%, rgba(255,255,255,0) 72%)",
          }}
        />

        <div
          style={{
            width: 510,
            height: 510,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.55)",
            border: "1px solid rgba(174,124,52,0.22)",
            boxShadow: "0 40px 110px rgba(120,90,50,0.15)",
            display: "grid",
            placeItems: "center",
            zIndex: 2,
          }}
        >
          <img
            src="/amethyst.png"
            alt="DIY Bracelet"
            style={{
              width: 455,
              height: 455,
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
        </div>
      </div>

      <div
        style={{
          background: "rgba(255,255,255,0.68)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.8)",
          borderRadius: 28,
          padding: 28,
          boxShadow: "0 28px 70px rgba(120,90,50,0.12)",
        }}
      >
        <p
          style={{
            letterSpacing: 3,
            color: "#9a672d",
            fontSize: 12,
            marginBottom: 22,
          }}
        >
          CHOOSE YOUR CRYSTALS
        </p>

        {crystals.map(([name, color]) => (
          <div
            key={name}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 0",
              borderBottom: "1px solid rgba(160,120,70,0.12)",
              fontSize: 14,
              color: "#4a4138",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: color,
                  boxShadow:
                    "inset 0 0 8px rgba(255,255,255,0.65), 0 6px 16px rgba(0,0,0,0.08)",
                }}
              />

              {name}
            </div>

            <span
              style={{
                color: "#a47432",
                fontSize: 22,
              }}
            >
              ›
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}