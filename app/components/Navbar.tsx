"use client";

import Link from "next/link";
import "../styles/layout.css";

export default function Navbar() {
  return (
    <nav className="container" style={{ display: "flex", gap: 24 }}>
      <strong>NovaMart</strong>

      <Link href="/">Shop</Link>
      <Link href="/new">New</Link>
      <Link href="/deals">Deals</Link>
      <Link href="/support">Support</Link>

      <div style={{ marginLeft: "auto" }}>
        <Link href="/cart">Cart</Link>
      </div>
    </nav>
  );
}
