import Navbar from "../components/Navbar";

export default function SupportPage() {
  return (
    <>
      <Navbar />
      <main style={{ padding: 16, maxWidth: 800, margin: "0 auto" }}>
        <h1 style={{ margin: "12px 0" }}>Support</h1>
        <p>Contact us: support@novamart.demo</p>
        <p>Returns: 30 days. Delivery: free over £40.</p>
        <p>Next step: we’ll connect this page to a small FAQ + contact form.</p>
      </main>
    </>
  );
}
