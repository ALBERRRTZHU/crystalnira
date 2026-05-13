type Props = {
  cartCount: number;
  openCart: () => void;
};

export default function Navbar({
  cartCount,
  openCart,
}: Props) {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "22px 40px",
        backdropFilter: "blur(12px)",
        background: "rgba(245,241,235,0.9)",
        borderBottom: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      <div
        style={{
          fontSize: 24,
          letterSpacing: 3,
          fontWeight: 600,
        }}
      >
        Crystalnira
      </div>

      <button
        onClick={openCart}
        style={{
          background: "#111",
          color: "white",
          padding: "10px 18px",
          borderRadius: 999,
          fontSize: 14,
          border: "none",
          cursor: "pointer",
        }}
      >
        Cart ({cartCount})
      </button>
    </nav>
  );
}