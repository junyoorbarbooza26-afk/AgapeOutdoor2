import products from "../components/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  return (
    <main className="container">
      <h1 className="title">🔥 Produtos em Destaque</h1>

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}
