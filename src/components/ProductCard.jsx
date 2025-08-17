import { Link } from "react-router-dom";
import { money, short } from "../utils/format";
import { useDispatch } from "react-redux";
import { addToCart } from "../state/store";

export default function ProductCard({ product, style, className = "" }) {
  const dispatch = useDispatch();

  return (
    <div className={`card ${className}`} style={style} tabIndex={0}>
      {/* FakeStore API → use product.id, product.image, product.title */}
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="content">
        <div className="spread">
          <h3 style={{ fontSize: "1rem" }}>{product.title}</h3>
          <span className="badge">{money(product.price)}</span>
        </div>
        <p style={{ color: "var(--muted)", marginTop: ".4rem" }}>
          {short(product.description, 90)}
        </p>
        <div
          className="stack"
          style={{ marginTop: ".8rem", justifyContent: "space-between" }}
        >
          <Link to={`/product/${product.id}`} className="btn ghost">
            View
          </Link>
          <button className="btn" onClick={() => dispatch(addToCart(product))}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

