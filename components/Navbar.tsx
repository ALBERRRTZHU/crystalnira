"use client";

import { Search, ShoppingBag, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 18,
        left: "50%",
        transform: "translateX(-50%)",
        width: "calc(100% - 42px)",
        maxWidth: 1440,
        zIndex: 100,
        backdropFilter: "blur(24px)",
        background: "rgba(255,255,255,0.58)",
        border: "1px solid rgba(255,255,255,0.82)",
        borderRadius: 26,
        boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
      }}
    >
      <div
        style={{
          height: 84,
          padding: "0 34px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "1px solid rgba(174,124,52,0.4)",
              display: "grid",
              placeItems: "center",
              color: "#a47432",
              fontSize: 18,
              background: "rgba(255,255,255,0.55)",
            }}
          >
            ✦
          </div>

          <div
            style={{
              fontFamily: "serif",
              fontSize: 38,
              letterSpacing: 4,
              color: "#a47432",
              fontWeight: 400,
            }}
          >
            Crystalnira
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 42,
            fontSize: 13,
            letterSpacing: 2,
            color: "#3d352d",
            alignItems: "center",
          }}
        >
          <a href="#home">HOME</a>
          <a href="#home">BĀZÌ TEST</a>
          <a href="#diy">DIY BRACELET</a>
          <a href="#stock">IN STOCK</a>
          <a href="#about">ABOUT</a>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            color: "#444",
          }}
        >
          <Search size={18} strokeWidth={1.8} />

          <User size={18} strokeWidth={1.8} />

          <div
            style={{
              position: "relative",
            }}
          >
            <ShoppingBag size={18} strokeWidth={1.8} />

            <div
              style={{
                position: "absolute",
                top: -10,
                right: -10,
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: "#c79b58",
                color: "white",
                fontSize: 10,
                display: "grid",
                placeItems: "center",
              }}
            >
              2
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}