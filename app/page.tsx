"use client";

import { useMemo, useState } from "react";

type Product = {
  name: string;
  price: number;
  image: string;
  description: string;
  energy: string;
  detail: string;
};

const bestSellers: Product[] = [
  {
    name: "Obsidian Flow",
    price: 59,
    image: "/obsidian.png",
    description: "Protection · Grounding · Calm",
    energy: "Water Element",
    detail:
      "Designed for emotional stability, grounding, and reducing overwhelming energy.",
  },
  {
    name: "Amethyst Dream",
    price: 69,
    image: "/amethyst.png",
    description: "Intuition · Focus · Balance",
    energy: "Fire Element",
    detail:
      "Created for clarity, emotional awareness, and mental focus.",
  },
  {
    name: "Moon Quartz",
    price: 79,
    image: "/moon.png",
    description: "Healing · Harmony · Renewal",
    energy: "Metal Element",
    detail:
      "A softer balancing bracelet inspired by emotional harmony and inner peace.",
  },
];

const cityList = [
  "Beijing, China",
  "Shanghai, China",
  "Guangzhou, China",
  "Shenzhen, China",
  "Hangzhou, China",
  "Tokyo, Japan",
  "Osaka, Japan",
  "Kyoto, Japan",
  "Seoul, South Korea",
  "Singapore",
  "Bangkok, Thailand",
  "New York, United States",
  "Los Angeles, United States",
  "London, United Kingdom",
  "Paris, France",
  "Toronto, Canada",
  "Sydney, Australia",
];

const elementMap: any = {
  wood: {
    name: "Wood",
    color: "#5D8C63",
    beads: [
      "Green Phantom",
      "Jade",
      "Peridot",
      "Green Rutilated Quartz",
    ],
    luckyColor: "Green",
    summary: "Growth, healing, expansion, emotional recovery.",
  },

  fire: {
    name: "Fire",
    color: "#A34747",
    beads: [
      "Amethyst",
      "Rose Quartz",
      "Red Agate",
      "Strawberry Quartz",
    ],
    luckyColor: "Red / Purple",
    summary: "Passion, confidence, attraction, emotional intensity.",
  },

  earth: {
    name: "Earth",
    color: "#B08D57",
    beads: [
      "Tiger Eye",
      "Amber",
      "Citrine",
      "Yellow Jade",
    ],
    luckyColor: "Gold / Yellow",
    summary: "Grounding, support, emotional stability.",
  },

  metal: {
    name: "Metal",
    color: "#BFC3C9",
    beads: [
      "Moonstone",
      "White Agate",
      "White Pearl",
      "Clear Quartz",
    ],
    luckyColor: "White / Silver",
    summary: "Focus, logic, protection, clarity.",
  },

  water: {
    name: "Water",
    color: "#2D4059",
    beads: [
      "Obsidian",
      "Aquamarine",
      "Kyanite",
      "Black Agate",
    ],
    luckyColor: "Black / Blue",
    summary: "Wisdom, calmness, wealth flow, emotional depth.",
  },
};

function getFiveElement(date: string) {
  if (!date) return "water";

  const year = Number(date.slice(0, 4));

  const elements = [
    "wood",
    "fire",
    "earth",
    "metal",
    "water",
  ];

  return elements[year % 5];
}

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<any[]>([]);

  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("12:00");
  const [birthPlace, setBirthPlace] = useState("");
  const [gender, setGender] = useState("Female");

  const [showResult, setShowResult] = useState(false);

  const [selectedBeads, setSelectedBeads] = useState<string[]>([]);

  const [activeProduct, setActiveProduct] =
    useState<Product | null>(null);

  const suggestions = cityList
    .filter((city) =>
      city
        .toLowerCase()
        .includes(birthPlace.toLowerCase())
    )
    .slice(0, 6);

  const elementKey = getFiveElement(birthDate);

  const element = elementMap[elementKey];

  const energyBars = useMemo(() => {
    return {
      wood: Math.floor(Math.random() * 40) + 40,
      fire: Math.floor(Math.random() * 40) + 40,
      earth: Math.floor(Math.random() * 40) + 40,
      metal: Math.floor(Math.random() * 40) + 40,
      water: Math.floor(Math.random() * 40) + 40,
    };
  }, [birthDate]);

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const diyPrice = 89 + selectedBeads.length * 8;

  const addToCart = (product: any) => {
    setCart([...cart, product]);
    setCartOpen(true);
  };

  return (
    <main
      style={{
        background: "#EDE6DB",
        backgroundImage:
          "radial-gradient(circle at top, rgba(255,255,255,0.7), transparent 40%)",
        color: "#111",
        fontFamily: "sans-serif",
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "22px 40px",
          background: "rgba(239,233,223,0.72)",
          backdropFilter: "blur(18px)",
          borderBottom:
            "1px solid rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
              textShadow:
                "0 10px 40px rgba(255,255,255,0.25)",
            letterSpacing: 2,
          }}
        >
          Crystalnira
        </div>

        <button
          onClick={() => setCartOpen(true)}
          style={{
            border: "none",
            borderRadius: 999,
            background: "#111",
            color: "white",
            padding: "12px 20px",
            cursor: "pointer",
            fontSize: 14,
          }}
        >
          Cart ({cart.length})
        </button>
      </nav>

      {/* CART */}
      {cartOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background:
              "rgba(0,0,0,0.45)",
            zIndex: 999,
          }}
          onClick={() => setCartOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "min(440px,100%)",
              height: "100vh",
              background: "white",
              padding: 30,
              overflowY: "auto",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                marginBottom: 30,
              }}
            >
              <h2>Your Cart</h2>

              <button
                onClick={() =>
                  setCartOpen(false)
                }
                style={{
                  border: "none",
                  background: "#eee",
                  borderRadius: "50%",
                  width: 38,
                  height: 38,
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <p style={{ color: "#777" }}>
                Your cart is empty.
              </p>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      gap: 14,
                      marginBottom: 18,
                      paddingBottom: 18,
                      borderBottom:
                        "1px solid rgba(0,0,0,0.08)",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: 82,
                        height: 82,
                        borderRadius: 18,
                        objectFit: "cover",
                      }}
                    />

                    <div style={{ flex: 1 }}>
                      <strong>
                        {item.name}
                      </strong>

                      <p
                        style={{
                          color: "#666",
                        }}
                      >
                        ${item.price}
                      </p>
                    </div>
                  </div>
                ))}

                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    marginTop: 30,
                    fontSize: 24,
                  }}
                >
                  <strong>Total</strong>
                  <strong>${total}</strong>
                </div>

                <button
                  style={{
                    marginTop: 30,
                    width: "100%",
                    padding: "18px 20px",
                    borderRadius: 999,
                    border: "none",
                    background:
                "linear-gradient(135deg,#111,#2A2A2A)",
              color: "white",
              cursor: "pointer",
              fontSize: 16,
              boxShadow:
                "0 10px 30px rgba(0,0,0,0.2)",
                  }}
                >
                  Checkout
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* PRODUCT MODAL */}
      {activeProduct && (
        <div
          onClick={() => setActiveProduct(null)}
          style={{
            position: "fixed",
            inset: 0,
            background:
              "rgba(0,0,0,0.55)",
            zIndex: 999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(1000px,100%)",
              background:
                  "linear-gradient(180deg, rgba(255,255,255,0.96), rgba(248,243,236,0.92))",
                borderRadius: 34,
                border:
                  "1px solid rgba(255,255,255,0.65)",
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(320px,1fr))",
            }}
          >
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              style={{
                width: "100%",
                height: "100%",
                minHeight: 540,
                objectFit: "cover",
              }}
            />

            <div
              style={{
                padding: 40,
              }}
            >
              <p
                style={{
                  letterSpacing: 3,
                  color: "#777",
                  fontSize: 12,
                }}
              >
                {activeProduct.energy}
              </p>

              <h2
                style={{
                  fontSize: 54,
                  lineHeight: 1,
                  margin: "16px 0",
                }}
              >
                {activeProduct.name}
              </h2>

              <p
                style={{
                  color: "#555",
                  lineHeight: 1.9,
                  fontSize: 17,
                }}
              >
                {activeProduct.detail}
              </p>

              <div
                style={{
                  marginTop: 30,
                  padding: 24,
                  background: "#F7F3ED",
                  borderRadius: 24,
                }}
              >
                <strong>
                  Recommended for:
                </strong>

                <p
                  style={{
                    marginTop: 10,
                    color: "#666",
                    lineHeight: 1.8,
                  }}
                >
                  Emotional balance, energy protection,
                  and spiritual grounding.
                </p>
              </div>

              <div
                style={{
                  marginTop: 36,
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                }}
              >
                <strong
                  style={{
                    fontSize: 38,
                  }}
                >
                  ${activeProduct.price}
                </strong>

                <button
                  onClick={() =>
                    addToCart(activeProduct)
                  }
                  style={{
                    padding: "18px 28px",
                    borderRadius: 999,
                    border: "none",
                    background: "#111",
                    color: "white",
                    fontSize: 16,
                    cursor: "pointer",
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HERO */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "120px 20px 80px",
          background:
            "radial-gradient(circle at top, rgba(255,255,255,0.95), rgba(255,255,255,0) 35%), linear-gradient(180deg,#F6EFE5 0%,#E6D7C5 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: 1000,
          }}
        >
          <div
          style={{
            position: "absolute",
            width: 760,
            height: 760,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,255,255,0))",
            top: -260,
            left: "50%",
            transform: "translateX(-50%)",
            filter: "blur(40px)",
            opacity: 0.95,
          }}
        />

        <p
          style={{
            letterSpacing: 6,
              fontSize: 12,
              color: "#666",
              marginBottom: 24,
            }}
          >
            FIVE ELEMENT ENERGY JEWELRY
          </p>

          <h1
            style={{
              fontSize: "clamp(72px,10vw,140px)",
              letterSpacing: "-0.05em",
              lineHeight: 0.9,
              marginBottom: 30,
              fontWeight: 700,
              textShadow:
                "0 10px 40px rgba(255,255,255,0.25)",
            }}
          >
            Discover
            <br />
            Your Energy
          </h1>

          <p
            style={{
              maxWidth: 760,
              margin: "0 auto",
              lineHeight: 1.9,
              fontSize: 21,
              color: "#555",
            }}
          >
            Personalized crystal bracelets inspired by traditional Five Elements philosophy and modern luxury jewelry design.
          </p>
        </div>
      </section>

      {/* TEST */}
      <section
        style={{
          padding: "120px 20px",
          maxWidth: 1250,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: 60,
          }}
        >
          <p
            style={{
              letterSpacing: 4,
              fontSize: 12,
              color: "#777",
              marginBottom: 16,
            }}
          >
            STEP 1
          </p>

          <h2
            style={{
              fontSize: 64,
            }}
          >
            Five Element Analysis
          </h2>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: 40,
            padding: 40,
            boxShadow:
              "0 30px 120px rgba(0,0,0,0.08)",
            border:
              "1px solid rgba(255,255,255,0.6)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(240px,1fr))",
              gap: 20,
            }}
          >
            <input
              type="date"
              value={birthDate}
              onChange={(e) =>
                setBirthDate(e.target.value)
              }
              style={{
                padding: 18,
                borderRadius: 18,
                border:
                  "1px solid rgba(0,0,0,0.08)",
                fontSize: 15,
              }}
            />

            <input
              type="time"
              value={birthTime}
              onChange={(e) =>
                setBirthTime(e.target.value)
              }
              style={{
                padding: 18,
                borderRadius: 18,
                border:
                  "1px solid rgba(0,0,0,0.08)",
                fontSize: 15,
              }}
            />

            <div
              style={{
                position: "relative",
              }}
            >
              <input
                value={birthPlace}
                onChange={(e) =>
                  setBirthPlace(e.target.value)
                }
                placeholder="Birth Place"
                style={{
                  width: "100%",
                  padding: 18,
                  borderRadius: 18,
                  border:
                    "1px solid rgba(0,0,0,0.08)",
                  fontSize: 15,
                  boxSizing: "border-box",
                }}
              />

              {birthPlace &&
                suggestions.length > 0 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 70,
                      left: 0,
                      right: 0,
                      background: "white",
                      borderRadius: 20,
                      overflow: "hidden",
                      boxShadow:
                        "0 20px 40px rgba(0,0,0,0.1)",
                      zIndex: 50,
                    }}
                  >
                    {suggestions.map((city) => (
                      <button
                        key={city}
                        onClick={() =>
                          setBirthPlace(city)
                        }
                        style={{
                          width: "100%",
                          padding:
                            "14px 18px",
                          border: "none",
                          background:
                            "white",
                          textAlign:
                            "left",
                          cursor:
                            "pointer",
                        }}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
            </div>

            <select
              value={gender}
              onChange={(e) =>
                setGender(e.target.value)
              }
              style={{
                padding: 18,
                borderRadius: 18,
                border:
                  "1px solid rgba(0,0,0,0.08)",
                fontSize: 15,
              }}
            >
              <option>Female</option>
              <option>Male</option>
            </select>
          </div>

          <button
            onClick={() =>
              setShowResult(true)
            }
            style={{
              marginTop: 28,
              padding: "18px 34px",
              borderRadius: 999,
              border: "none",
              background:
                "linear-gradient(135deg,#111,#2A2A2A)",
              color: "white",
              cursor: "pointer",
              fontSize: 16,
              boxShadow:
                "0 10px 30px rgba(0,0,0,0.2)",
            }}
          >
            Generate My Energy Report
          </button>

          {showResult && (
            <div
              style={{
                marginTop: 50,
                background:
                "linear-gradient(180deg,#F7F2EA,#EFE4D5)",
                borderRadius: 34,
                padding: 34,
              }}
            >
              <p
                style={{
                  letterSpacing: 3,
                  fontSize: 12,
                  color: "#777",
                }}
              >
                YOUR RESULT
              </p>

              <h3
                style={{
                  fontSize: 54,
                  margin: "12px 0",
                }}
              >
                {element.name} Element
              </h3>

              <p
                style={{
                  color: "#555",
                  lineHeight: 1.9,
                  maxWidth: 720,
                }}
              >
                {element.summary}
              </p>

              <div
                style={{
                  marginTop: 40,
                }}
              >
                {Object.entries(
                  energyBars
                ).map(([key, value]) => (
                  <div
                    key={key}
                    style={{
                      marginBottom: 18,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent:
                          "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          textTransform:
                            "capitalize",
                        }}
                      >
                        {key}
                      </span>

                      <span>{value}%</span>
                    </div>

                    <div
                      style={{
                        height: 10,
                        borderRadius: 999,
                        background:
                          "rgba(0,0,0,0.08)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${value}%`,
                          height: "100%",
                          background:
                            elementMap[key]
                              .color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: 40,
                  padding: 28,
                  background: "white",
                  borderRadius: 26,
                }}
              >
                <h4
                  style={{
                    fontSize: 26,
                    marginBottom: 14,
                  }}
                >
                  Recommended Crystal Beads
                </h4>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 12,
                    marginTop: 20,
                  }}
                >
                  {element.beads.map(
                    (bead: string) => (
                      <button
                        key={bead}
                        onClick={() => {
                          if (
                            !selectedBeads.includes(
                              bead
                            )
                          ) {
                            setSelectedBeads([
                              ...selectedBeads,
                              bead,
                            ]);
                          }
                        }}
                        style={{
                          padding:
                            "12px 18px",
                          borderRadius: 999,
                          border: "none",
                          background:
                            "#111",
                          color: "white",
                          cursor:
                            "pointer",
                        }}
                      >
                        + {bead}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* DIY */}
      <section
        style={{
          padding: "120px 20px",
          background: "#111",
          color: "white",
        }}
      >
        <div
          style={{
            maxWidth: 1250,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: 60,
            }}
          >
            <p
              style={{
                letterSpacing: 4,
                fontSize: 12,
                color: "#aaa",
                marginBottom: 16,
              }}
            >
              STEP 2
            </p>

            <h2
              style={{
                fontSize: 64,
              }}
            >
              DIY Bracelet Studio
            </h2>
          </div>

          <div
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04))",
              border:
                "1px solid rgba(255,255,255,0.08)",
              borderRadius: 40,
              padding: 40,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
                marginBottom: 34,
                flexWrap: "wrap",
                gap: 20,
              }}
            >
              <h3
                style={{
                  fontSize: 40,
                }}
              >
                Your Bracelet
              </h3>

              <div
                style={{
                  fontSize: 34,
                  fontWeight: 700,
              textShadow:
                "0 10px 40px rgba(255,255,255,0.25)",
                }}
              >
                ${diyPrice}
              </div>
            </div>

            {selectedBeads.length === 0 ? (
              <p
                style={{
                  color: "#bbb",
                }}
              >
                Add recommended crystals from your
                energy report.
              </p>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                {selectedBeads.map((bead) => (
                  <button
                    key={bead}
                    onClick={() =>
                      setSelectedBeads(
                        selectedBeads.filter(
                          (b) =>
                            b !== bead
                        )
                      )
                    }
                    style={{
                      padding:
                        "12px 18px",
                      borderRadius: 999,
                      border: "none",
                      background:
                        "white",
                      color: "#111",
                      cursor: "pointer",
                    }}
                  >
                    {bead} ×
                  </button>
                ))}
              </div>
            )}

            <div
              style={{
                marginTop: 44,
                padding: 30,
                borderRadius: 30,
                background:
                  "rgba(255,255,255,0.05)",
              }}
            >
              <p
                style={{
                  color: "#bbb",
                  marginBottom: 20,
                }}
              >
                Bracelet Preview
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                }}
              >
                {Array.from({
                  length: 14,
                }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background:
                        i % 3 === 0
                          ? "#111"
                          : i % 3 === 1
                          ? "#6F4BC3"
                          : "#E7DED0",
                      border:
                        "1px solid rgba(255,255,255,0.2)",
                      boxShadow:
                        "inset 0 0 8px rgba(255,255,255,0.18)",
                    }}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={() =>
                addToCart({
                  name: "DIY Custom Bracelet",
                  price: diyPrice,
                  image: "/amethyst.png",
                })
              }
              style={{
                marginTop: 40,
                width: "100%",
                padding: "20px 20px",
                borderRadius: 999,
                border: "none",
                background: "white",
                color: "#111",
                fontSize: 17,
                cursor: "pointer",
              }}
            >
              Add DIY Bracelet to Cart
            </button>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        style={{
          padding: "140px 20px",
          maxWidth: 1350,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: 70,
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
            STEP 3
          </p>

          <h2
            style={{
              fontSize: 64,
            }}
          >
            Signature Collection
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(340px,1fr))",
            alignItems: "stretch",
            gap: 34,
          }}
        >
          {bestSellers.map((item) => (
            <div
              key={item.name}
              style={{
                background: "white",
                borderRadius: 34,
                overflow: "hidden",
                boxShadow:
                  "0 20px 60px rgba(0,0,0,0.08)",
                transition: "0.35s ease",
                transform: "translateY(0px)",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: 460,
                  objectFit: "cover",
                }}
              />

              <div
                style={{
                  padding: 32,
                }}
              >
                <p
                  style={{
                    color: "#777",
                    fontSize: 13,
                    letterSpacing: 2,
                  }}
                >
                  {item.energy}
                </p>

                <h3
                  style={{
                    fontSize: 40,
                    margin: "12px 0",
                  }}
                >
                  {item.name}
                </h3>

                <p
                  style={{
                    color: "#666",
                    lineHeight: 1.8,
                    marginBottom: 30,
                  }}
                >
                  {item.description}
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems: "center",
                  }}
                >
                  <strong
                    style={{
                      fontSize: 34,
                    }}
                  >
                    ${item.price}
                  </strong>

                  <div
                    style={{
                      display: "flex",
                      gap: 12,
                    }}
                  >
                    <button
                      onClick={() =>
                        setActiveProduct(item)
                      }
                      style={{
                        padding:
                          "14px 20px",
                        borderRadius: 999,
                        border:
                          "1px solid rgba(0,0,0,0.1)",
                        background:
                          "white",
                        cursor:
                          "pointer",
                      }}
                    >
                      View
                    </button>

                    <button
                      onClick={() =>
                        addToCart(item)
                      }
                      style={{
                        padding:
                          "14px 24px",
                        borderRadius: 999,
                        border: "none",
                        background:
                          "#111",
                        color: "white",
                        cursor:
                          "pointer",
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <section
        style={{
          padding: "120px 20px",
          background:
            "linear-gradient(to bottom,#F1E8DA,#E7D9C6)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(20px)",
            borderRadius: 40,
            padding: 50,
            border:
              "1px solid rgba(255,255,255,0.6)",
            boxShadow:
              "0 30px 80px rgba(0,0,0,0.08)",
            textAlign: "center",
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
            PRIVATE ENERGY CONSULTATION
          </p>

          <h2
            style={{
              fontSize: "clamp(44px,7vw,84px)",
              lineHeight: 1,
              marginBottom: 24,
            }}
          >
            Your Bracelet.
            <br />
            Your Energy.
          </h2>

          <p
            style={{
              maxWidth: 760,
              margin: "0 auto",
              color: "#555",
              lineHeight: 1.9,
              fontSize: 18,
            }}
          >
            Crystalnira combines traditional Eastern Five Elements philosophy with contemporary luxury jewelry design to create deeply personal crystal bracelets.
          </p>

          <button
            style={{
              marginTop: 36,
              padding: "18px 34px",
              borderRadius: 999,
              border: "none",
              background: "#111",
              color: "white",
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            Begin Your Analysis
          </button>
        </div>
      </section>

      <footer
        style={{
          padding: "80px 20px",
          textAlign: "center",
          borderTop:
            "1px solid rgba(0,0,0,0.08)",
          color: "#777",
        }}
      >
        <h3
          style={{
            fontSize: 34,
            marginBottom: 16,
          }}
        >
          Crystalnira
        </h3>

        <p>
          Five Element Crystal Jewelry
        </p>

        <div
          style={{
            marginTop: 20,
            fontSize: 14,
          }}
        >
          © 2026 Crystalnira. All rights reserved.
        </div>
      </footer>
    </main>
  );
}