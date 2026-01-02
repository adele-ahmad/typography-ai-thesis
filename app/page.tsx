import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductGrid";
import "./styles/globals.css";
import "./styles/layout.css";


export default function Home() {
  return (
    <>
      <Navbar />

      <main className="container">
        <h1>Build your everyday setup.</h1>
        <p>
          A real storefront that will later adapt layout, typography, spacing,
          and contrast using AI.
        </p>

        <section className="grid">
          <ProductCard
            title="Minimal Watch"
            price="£79.00"
            image="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
          />
          <ProductCard
            title="Wireless Earbuds"
            price="£49.00"
            image="https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
          />
          <ProductCard
            title="Desk Lamp"
            price="£29.00"
            image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
          />
          <ProductCard
            title="Running Cap"
            price="£9.00"
            image="https://images.unsplash.com/photo-1528701800489-20be9c8b1f59"
          />
        </section>
      </main>
    </>
  );
}
