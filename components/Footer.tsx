"use client";

const features = [
  ["✧", "Natural Crystals", "Selected with Care"],
  ["◎", "Handmade Jewelry", "Made for Your Energy"],
  ["♢", "Energy Cleansing", "Purified Before Shipping"],
  ["♡", "Worldwide Shipping", "Packed with Intention"],
];

export default function Footer() {
  return (
    <footer
      id="about"
      style={{
        background:
          "linear-gradient(180deg,#f6efe5 0%,#efe2d1 100%)",
        borderTop: "1px solid rgba(180,140,80,0.18)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "44px 70px",
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 30,
          borderBottom: "1px solid rgba(180,140,80,0.16)",
        }}
      >
        {features.map(([icon, title, text]) => (
          <div
            key={title}
            style={{
              display: "flex",
              gap: 16,
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.55)",
                border: "1px solid rgba(174,124,52,0.18)",
                display: "grid",
                placeItems: "center",
                color: "#a47432",
                fontSize: 24,
                boxShadow: "0 12px 28px rgba(120,90,50,0.08)",
              }}
            >
              {icon}
            </div>

            <div>
              <div
                style={{
                  fontSize: 15,
                  color: "#3b352f",
                  marginBottom: 4,
                }}
              >
                {title}
              </div>

              <div
                style={{
                  fontSize: 13,
                  color: "#766a5d",
                  lineHeight: 1.6,
                }}
              >
                {text}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: "90px 24px 60px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 520,
            height: 520,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.85), rgba(255,255,255,0))",
            left: "50%",
            top: "50%",
            transform: "translate(-50%,-50%)",
            pointerEvents: "none",
          }}
        />

        <p
          style={{
            letterSpacing: 5,
            fontSize: 12,
            color: "#9c7a4a",
            marginBottom: 24,
            position: "relative",
            zIndex: 2,
          }}
        >
          CRYSTAL ENERGY · MODERN LUXURY
        </p>

        <h2
          style={{
            fontFamily: "serif",
            fontSize: "clamp(62px,8vw,130px)",
            letterSpacing: 5,
            lineHeight: 0.9,
            color: "#a47432",
            fontWeight: 400,
            margin: 0,
            position: "relative",
            zIndex: 2,
          }}
        >
          Crystalnira
        </h2>

        <p
          style={{
            maxWidth: 720,
            margin: "30px auto 0",
            lineHeight: 1.9,
            color: "#5d554d",
            fontSize: 18,
            position: "relative",
            zIndex: 2,
          }}
        >
          Inspired by Eastern Five Elements philosophy and designed with modern
          jewelry aesthetics for your personal energy ritual.
        </p>

        <div
          style={{
            marginTop: 44,
            display: "flex",
            justifyContent: "center",
            gap: 14,
            flexWrap: "wrap",
            position: "relative",
            zIndex: 2,
          }}
        >
          <input
            placeholder="Enter your email"
            style={{
              width: 340,
              maxWidth: "100%",
              padding: "18px 24px",
              borderRadius: 999,
              border: "1px solid rgba(174,124,52,0.18)",
              background: "rgba(255,255,255,0.68)",
              outline: "none",
              fontSize: 15,
            }}
          />

          <button
            style={{
              padding: "18px 32px",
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
            JOIN →
          </button>
          className="gold-button"
        </div>

        <div
          style={{
            marginTop: 60,
            color: "#8f816f",
            fontSize: 13,
            letterSpacing: 1,
            position: "relative",
            zIndex: 2,
          }}
        >
          © 2026 CRYSTALNIRA · ALL RIGHTS RESERVED
        </div>
      </div>
    </footer>
  );
}