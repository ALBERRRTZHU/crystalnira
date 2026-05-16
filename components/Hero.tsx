"use client";

export default function Hero() {
  const elements = [
    ["木", "WOOD", "#88a66c", "50%", "0%"],
    ["火", "FIRE", "#d96b61", "12%", "34%"],
    ["土", "EARTH", "#d9aa55", "88%", "34%"],
    ["金", "METAL", "#c8c0b5", "26%", "82%"],
    ["水", "WATER", "#7ca8c9", "74%", "82%"],
  ];

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "150px 70px 80px",
        background:
          "radial-gradient(circle at 72% 42%, rgba(255,255,255,0.96), rgba(255,255,255,0.55) 32%, rgba(247,241,232,0.96) 70%), linear-gradient(180deg,#fbf8f3,#f3eadf)",
        display: "grid",
        gridTemplateColumns: "0.82fr 1.18fr",
        gap: 56,
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "relative", zIndex: 2 }}>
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
          PART 1 · PERSONAL ENERGY READING
        </p>

        <h1
          style={{
            fontFamily: "serif",
            fontSize: "clamp(86px, 10vw, 150px)",
            lineHeight: 0.88,
            letterSpacing: 6,
            color: "#a47432",
            fontWeight: 400,
            margin: 0,
          }}
        >
          BĀZÌ
          <br />
          TEST
        </h1>

        <p
          style={{
            marginTop: 30,
            fontSize: 21,
            lineHeight: 1.9,
            color: "#3b352f",
            maxWidth: 470,
          }}
        >
          Discover your five elements and find the crystal energy designed for
          your personal balance.
        </p>

        <button
        className="gold-button"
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
            boxShadow: "0 18px 38px rgba(170,120,50,0.25)",
          }}
        >
          START YOUR TEST →
        </button>

        <div
          style={{
            display: "flex",
            gap: 22,
            marginTop: 52,
            flexWrap: "wrap",
          }}
        >
          {elements.map(([cn, en, color]) => (
            <div key={en} style={{ textAlign: "center" }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: "50%",
                  background: color,
                  color: "white",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 28,
                  marginBottom: 10,
                  boxShadow: "0 16px 28px rgba(100,70,40,0.16)",
                }}
              >
                {cn}
              </div>
              <div style={{ fontSize: 11, letterSpacing: 1.5, color: "#6b5a45" }}>
                {en}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: "relative",
          height: 720,
          display: "grid",
          placeItems: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 720,
            height: 720,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.92), rgba(255,255,255,0.28) 42%, rgba(255,255,255,0) 70%)",
            filter: "blur(8px)",
          }}
        />

        <div
          style={{
            position: "absolute",
            width: 610,
            height: 610,
            borderRadius: "50%",
            border: "1px solid rgba(174,124,52,0.36)",
          }}
        />

        <div
          style={{
            position: "absolute",
            width: 470,
            height: 470,
            borderRadius: "50%",
            border: "1px solid rgba(174,124,52,0.18)",
          }}
        />

        <img
        className="soft-float"
          src="/moon.png"
          alt="Crystal bracelet"
          style={{
            width: 440,
            height: 440,
            objectFit: "cover",
            borderRadius: "50%",
            boxShadow: "0 40px 100px rgba(120,90,50,0.18)",
            zIndex: 2,
          }}
        />

        {elements.map(([cn, en, , left, top]) => (
          <div
            key={en}
            style={{
              position: "absolute",
              left,
              top,
              transform: "translate(-50%, -50%)",
              width: 92,
              height: 92,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.78)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(174,124,52,0.38)",
              display: "grid",
              placeItems: "center",
              textAlign: "center",
              color: "#8a652f",
              boxShadow: "0 22px 45px rgba(100,70,40,0.12)",
              zIndex: 3,
            }}
          >
            <div>
              <div style={{ fontSize: 34 }}>{cn}</div>
              <div style={{ fontSize: 10, letterSpacing: 1 }}>{en}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}