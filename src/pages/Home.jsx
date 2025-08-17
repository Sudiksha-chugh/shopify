import { useQuery } from "@tanstack/react-query";
import ProductGrid from "../components/ProductGrid";
import "./Home.css";

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await fetch("https://fakestoreapi.com/products?limit=24");
      return res.json();
    },
  });

  return (
    <main className="page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Discover the Future of Shopping</h1>
          <p className="hero-subtitle">
            Curated products just for you. Smooth, modern, and dynamic.
          </p>
          <button className="hero-btn">Shop Now</button>
        </div>
      </section>

      {/* Products Section */}
      <section className="container products-section">
        <h2 className="section-title">Featured Products</h2>
        <p className="section-subtitle">
          Live data from FakeStore API
        </p>
        <ProductGrid products={data || []} isLoading={isLoading} />
      </section>
    </main>
  );
}
