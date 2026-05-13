type Props = {
  beads: string[];
};

export default function DIYBuilder({
  beads,
}: Props) {
  return (
    <section
      style={{
        padding: "100px 20px",
        background: "#111",
        color: "white",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: 50,
          }}
        >
          <p
            style={{
              letterSpacing: 4,
              fontSize: 12,
              color: "#aaa",
              marginBottom: 18,
            }}
          >
            STEP 2
          </p>

          <h2
            style={{
              fontSize: 56,
            }}
          >
            DIY Bracelet
          </h2>
        </div>

        <div
          style={{
            background:
              "rgba(255,255,255,0.08)",
            borderRadius: 30,
            padding: 34,
          }}
        >
          <h3
            style={{
              fontSize: 30,
              marginBottom: 20,
            }}
          >
            Selected Beads
          </h3>

          {beads.length === 0 ? (
            <p
              style={{
                color: "#bbb",
              }}
            >
              Add stones from your
              five-element result.
            </p>
          ) : (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              {beads.map((bead) => (
                <div
                  key={bead}
                  style={{
                    padding:
                      "12px 18px",
                    borderRadius: 999,
                    background:
                      "white",
                    color: "#111",
                  }}
                >
                  {bead}
                </div>
              ))}
            </div>
          )}

          <div
            style={{
              marginTop: 40,
            }}
          >
            <p
              style={{
                color: "#bbb",
                marginBottom: 14,
              }}
            >
              Bracelet Preview
            </p>

            <div
              style={{
                display: "flex",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              {Array.from({
                length: 14,
              }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius:
                      "50%",
                    background:
                      i % 2 === 0
                        ? "#ddd"
                        : "#777",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}