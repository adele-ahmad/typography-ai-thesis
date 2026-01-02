import "../styles/product-card.css";

type Props = {
  title: string;
  price: string;
  image: string;
};

export default function ProductCard({ title, price, image }: Props) {
  return (
    <div className="product-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>Clean product copy that adapts via AI later.</p>
      <span className="price">{price}</span>

      <div className="actions">
        <button className="primary">Add to cart</button>
        <button className="secondary">Details</button>
      </div>
    </div>
  );
}
