"use client";

import Navbar from "../components/Navbar";
import { useCart } from "../lib/cart";

export default function CartPage() {
  const { items, total, remove, clear } = useCart();

  return (
    <>
      <Navbar />
      <main style={{ padding: 16, maxWidth: 900, margin: "0 auto" }}>
        <h1 style={{ margin: "12px 0" }}>Cart</h1>

        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <div style={{ display: "grid", gap: 12 }}>
              {items.map((x) => (
                <div
                  key={x.product.id}
                  style={{
                    border: "1px solid #2a2a2a",
                    borderRadius: 14,
                    padding: 12,
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <div>
                    <b>{x.product.name}</b>
                    <div style={{ opacity: 0.8 }}>
                      £{x.product.price.toFixed(2)} × {x.qty}
                    </div>
                  </div>

                  <button
                    onClick={() => remove(x.product.id)}
                    style={{
                      border: "1px solid #2a2a2a",
                      borderRadius: 12,
                      padding: "8px 12px",
                      background: "transparent",
                      color: "white",
                      cursor: "pointer",
                      height: 40,
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <b>Total: £{total.toFixed(2)}</b>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={clear} style={{ padding: "10px 14px", borderRadius: 12, cursor: "pointer" }}>
                  Clear
                </button>
                <button style={{ padding: "10px 14px", borderRadius: 12, cursor: "pointer" }}>
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </>
  );
}
