import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import Skeleton from "./Skeleton";

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch products from FakeStore API
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <div className="grid cols-2 container" style={{ marginTop: "1rem" }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} height={260} />
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid cols-2 cols-3 cols-4 container"
      style={{ marginTop: "1rem" }}
    >
      {products.map((p, i) => (
        <ProductCard
          key={p.id}
          product={p}
          className="page"
          style={{ animationDelay: `${i * 60}ms` }}
        />
      ))}
    </div>
  );
}
