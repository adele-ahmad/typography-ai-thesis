import Navbar from "../components/Navbar";
import ProductGrid from "../components/ProductGrid";
import { PRODUCTS } from "../lib/products";

export default function NewPage() {
  const filtered = PRODUCTS.filter((p) => p.isNew);

  return (
    <>
      <Navbar />
      <main style={{ padding: 16, maxWidth: 1140, margin: "0 auto" }}>
        <h1 style={{ margin: "12px 0" }}>New</h1>
        <ProductGrid products={filtered} />
      </main>
    </>
  );
}
