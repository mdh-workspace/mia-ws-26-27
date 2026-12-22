import type { Go } from '../App';
import { Header, Mia } from '../components';

// [label, x, y, width, height] inside a 440 x 320 floor plan
type Box = [string, number, number, number, number];
const boxes: Box[] = [
  ...['1.51', '1.54', '1.55', '1.56'].map((r, i): Box => [r, 24 + i * 45, 64, 42, 40]),
  ...['1.63', '1.64', '1.65'].map((r, i): Box => [r, 24 + i * 48, 132, 45, 36]),
  ...['1.02', '1.15', '1.16', '1.17'].map((r, i): Box => [r, 24 + i * 35, 194, 33, 38]),
  ...['1.26', '1.27', '1.28', 'WC'].map((r, i): Box => [r, 24 + i * 41, 260, 38, 42]),
  ...['1.41', '1.42', '1.45', '1.46'].map((r, i): Box => [r, 236, 96 + i * 30, 38, 28]),
  ['1.31', 172, 138, 36, 26], ['1.32', 172, 167, 36, 26], ['Print', 172, 196, 36, 22],
  ['Support', 278, 204, 70, 38], ['Intl. Office', 352, 204, 72, 38],
  ['Exam Office', 278, 270, 60, 32], ['IT Support', 342, 270, 42, 32], ['Kitchen', 388, 270, 40, 32],
  ['Lift / Foyer', 186, 270, 62, 32],
];

export default function RoomMap({ go, room }: { go: Go; room: string }) {
  const target = boxes.find(b => b[0] === room);
  const [, x, y, w, h] = target ?? ['', 0, 0, 0, 0];
  const cx = x + w / 2;
  return (
    <section>
      <Header go={go} />
      <div className="map-side">
        <button className="pill" onClick={() => go({ name: 'rooms' })}>← ALL ROOMS</button>
        <h1 className="room-no blue">{room}</h1>
        <Mia size={150} />
      </div>
      <svg className="map" viewBox="0 0 440 320" role="img" aria-label={`Floor plan showing room ${room}`}>
        {target && <path d={`M224 224 V118 H${cx} V${y + h / 2}`} fill="none" stroke="#000" strokeWidth="2" strokeDasharray="5 4" />}
        {boxes.map(([label, bx, by, bw, bh]) => (
          <g key={label}>
            <rect x={bx} y={by} width={bw} height={bh} rx="5" fill={label === room ? '#0028f0' : label === 'WC' ? '#fff3b0' : '#fff'} stroke="#000" />
            <text x={bx + bw / 2} y={by + bh / 2 + 3} fill={label === room ? '#fff' : '#000'}>{label}</text>
          </g>
        ))}
        <rect x="200" y="224" width="50" height="42" rx="7" />
        <text x="225" y="248" fill="#ffe436">You are here</text>
        {target && <circle cx={cx} cy={y + h + 8} r="7" fill="#ffe436" stroke="#000" strokeWidth="2" />}
      </svg>
    </section>
  );
}
