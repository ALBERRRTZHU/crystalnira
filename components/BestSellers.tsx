import { products } from "../data/products";

type Props = {
  addToCart: (product: any) => void;
};

export default function BestSellers({
  addToCart,
}: Props) {
  return (
    <section
      style={{
        padding: "120px 20px",
        maxWidth: 1300,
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
            fontSize: 56,
          }}
        >
          Best Sellers
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 34,
        }}
      >
        {products.map((item) => (
          <div
            key={item.name}
            style={{
              background: "white",
              borderRadius: 30,
              overflow: "hidden",
              boxShadow:
                "0 10px 40px rgba(0,0,0,0.08)",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: 420,
                objectFit: "cover",
              }}
            />

            <div style={{ padding: 30 }}>
              <h3
                style={{
                  fontSize: 36,
                  marginBottom: 14,
                  fontWeight: 500,
                }}
              >
                {item.name}
              </h3>

              <p
                style={{
                  color: "#666",
                  marginBottom: 28,
                  lineHeight: 1.7,
                }}
              >
                {item.description}
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                }}
              >
                <strong
                  style={{
                    fontSize: 28,
                  }}
                >
                  ${item.price}
                </strong>

                <button
                  onClick={() => addToCart(item)}
                  style={{
                    padding: "14px 24px",
                    borderRadius: 999,
                    border: "none",
                    background: "#111",
                    color: "white",
                    cursor: "pointer",
                    fontSize: 15,
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}