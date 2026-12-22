const rooms = ['1.02', '1.15', '1.16', '1.17', '1.26', '1.27', '1.28', '1.31', '1.32', '1.41',
  '1.42', '1.45', '1.46', '1.51', '1.54', '1.55', '1.56', '1.63', '1.64', '1.65'];

export default function Rooms() {
  return (
    <main>
      <h1 className="title">WHERE <strong>TO?</strong></h1>
      <div className="rooms">
        {rooms.map((room) => (
          <button key={room} className="pill">{room}</button>
        ))}
      </div>
    </main>
  );
}