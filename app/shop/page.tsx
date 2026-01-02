import Navbar from "../../components/Navbar";
import ProductGrid from "../../components/ProductGrid";
import { PRODUCTS } from "../../lib/products";
import "../../styles/globals.css";
import "../../styles/layout.css";


export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim().toLowerCase();

  const filtered = q
    ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q))
    : PRODUCTS;

  return (
    <>
      <Navbar />
      <main style={{ padding: 16, maxWidth: 1140, margin: "0 auto" }}>
        <h1 style={{ margin: "12px 0" }}>Shop</h1>
        {q ? <p style={{ opacity: 0.8 }}>Search results for: <b>{sp.q}</b></p> : null}
        <ProductGrid products={filtered} />
      </main>
    </>
  );
}
