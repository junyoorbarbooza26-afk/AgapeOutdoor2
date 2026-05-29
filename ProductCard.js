export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price}</p>

      <button onClick={() => alert('Comprar via WhatsApp em breve!')}>
        Comprar
      </button>

      <style jsx>{`
        .card {
          background: #1a1a1a;
          padding: 10px;
          border-radius: 10px;
          text-align: center;
        }

        img {
          width: 100%;
          border-radius: 8px;
        }

        button {
          margin-top: 10px;
          background: gold;
          border: none;
          padding: 8px;
          width: 100%;
          cursor: pointer;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
}
