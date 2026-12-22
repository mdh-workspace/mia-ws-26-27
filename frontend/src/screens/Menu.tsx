const cards = [
  { small: 'Find a', big: 'ROOM', color: 'blue' },
  { small: 'Who can', big: 'HELP?', color: 'black' },
  { small: 'Quick', big: 'FAQ', color: 'white' },
  { small: 'Is Rajat', big: 'HERE?', color: 'yellow' },
  { small: 'At MDH', big: 'TODAY', color: 'pale' },
];

export default function Menu({ onFindRoom }: { onFindRoom: () => void }) {
  return (
    <main>
      <h1 className="title">WHAT DO<br /><strong>YOU NEED?</strong></h1>
      <div className="cards">
        {cards.map((card) => (
          <button
            key={card.big}
            className={`card ${card.color}`}
            onClick={card.big === 'ROOM' ? onFindRoom : undefined}
          >
            <span>{card.small}</span>
            <strong>{card.big}</strong>
          </button>
        ))}
      </div>
    </main>
  );
}