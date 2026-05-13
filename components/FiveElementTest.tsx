"use client";

import { useState } from "react";
import { elementData } from "../data/elements";

type Props = {
  addBead: (bead: string) => void;
};

export default function FiveElementTest({
  addBead,
}: Props) {
  const [birthDate, setBirthDate] =
    useState("");

  const [showResult, setShowResult] =
    useState(false);

  const result =
    elementData.water;

  return (
    <section
      style={{
        padding: "100px 20px",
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
            color: "#777",
            marginBottom: 18,
          }}
        >
          STEP 1
        </p>

        <h2
          style={{
            fontSize: 56,
          }}
        >
          Five Element Test
        </h2>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: 30,
          padding: 34,
          boxShadow:
            "0 10px 40px rgba(0,0,0,0.08)",
        }}
      >
        <label>Birth Date</label>

        <input
          type="date"
          value={birthDate}
          onChange={(e) =>
            setBirthDate(e.target.value)
          }
          style={{
            width: "100%",
            padding: 14,
            borderRadius: 14,
            border:
              "1px solid rgba(0,0,0,0.1)",
            marginTop: 10,
          }}
        />

        <button
          onClick={() =>
            setShowResult(true)
          }
          style={{
            marginTop: 30,
            padding: "16px 30px",
            borderRadius: 999,
            border: "none",
            background: "#111",
            color: "white",
            cursor: "pointer",
            fontSize: 16,
          }}
        >
          Generate Result
        </button>

        {showResult && (
          <div
            style={{
              marginTop: 40,
              background: "#f5f1eb",
              borderRadius: 24,
              padding: 28,
            }}
          >
            <h3
              style={{
                fontSize: 42,
              }}
            >
              {result.name}
            </h3>

            <p
              style={{
                marginTop: 20,
              }}
            >
              {result.meaning}
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginTop: 30,
              }}
            >
              {result.beads.map(
                (bead) => (
                  <button
                    key={bead}
                    onClick={() =>
                      addBead(bead)
                    }
                    style={{
                      padding:
                        "12px 18px",
                      borderRadius: 999,
                      border: "none",
                      background:
                        "white",
                      cursor: "pointer",
                    }}
                  >
                    {bead}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}