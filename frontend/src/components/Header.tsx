export default function Header({ onHome }: { onHome: () => void }) {  return (
    <header className="header">
      <div className="logo">
        <strong>mdh</strong>
        <small>Mediadesign Hochschule</small>
      </div>
      <button className="pill" onClick={onHome}>← Home</button>
      <span className="grow" />
      <button className="pill">Talk to a person</button>
      <button className="pill">🌐 EN</button>
    </header>
  );
}