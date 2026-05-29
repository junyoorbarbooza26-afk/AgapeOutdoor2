export default function Header() {
  return (
    <header className="header">
      <h2>Agape Marketplace</h2>

      <style jsx>{`
        .header {
          background: black;
          padding: 15px;
          text-align: center;
          border-bottom: 1px solid gold;
        }

        h2 {
          color: gold;
          margin: 0;
        }
      `}</style>
    </header>
  );
}
