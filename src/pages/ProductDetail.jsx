import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { appwrite } from "../services/appwrite";
import { money } from "../utils/format";
import { useDispatch } from "react-redux";
import { addToCart } from "../state/store";

export default function ProductDetail(){
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: product, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: () => appwrite.getProduct(id)
  });

  if (isLoading || !product) return <div className="container" style={{padding:"2rem 0"}}>Loading…</div>;

  return (
    <main className="page container" style={{padding:"1rem 0"}}>
      <div className="grid" style={{gridTemplateColumns:"1fr", gap:"2rem"}}>
        <div className="card" style={{overflow:"hidden"}}>
          <img src={product.imageUrl} alt={product.name} style={{maxHeight:480, objectFit:"cover"}} />
        </div>
        <div className="card">
          <div className="content">
            <h2 style={{fontSize:"1.8rem"}}>{product.name}</h2>
            <p style={{color:"var(--muted)", marginTop:".5rem"}}>{product.description}</p>
            <div className="spread" style={{marginTop:"1rem"}}>
              <span className="badge" style={{fontSize:"1.1rem"}}>{money(product.price)}</span>
              <div className="stack">
                <button className="btn" onClick={()=>dispatch(addToCart(product))}>Add to Cart</button>
                <Link className="btn ghost" to="/">Back</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
