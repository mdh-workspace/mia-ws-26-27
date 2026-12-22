import type { Go } from '../App';
import { Logo, Mia } from '../components';

export default function Welcome({ go }: { go: Go }) {
  return (
    <section className="welcome">
      <header><Logo /><span className="grow" /><button className="pill">🌐 English +11</button></header>
      <h1 className="title huge">HI, I’M<strong className="blue">MIA.</strong></h1>
      <p className="intro">Your reception buddy. Find rooms, people and answers, or simply ask me.</p>
      <div className="actions">
        <button className="pill primary" onClick={() => go({ name: 'menu' })}>BROWSE TOPICS →</button>
        <button className="pill" onClick={() => go({ name: 'chat' })}>🎙 Or just ask me</button>
      </div>
      <div className="hero"><Mia size={270} /></div>
      <aside className="event">
        <small>✧ COMING UP AT MDH</small><b>VISIONARY VOICES</b><span>Tue 15 Dec · 3 pm · Foyer</span>
      </aside>
      <footer className="ticker">• FRAG MICH ALLES • CHIEDIMI TUTTO • मुझसे कुछ भी पूछो • 问我任何问题 • ASK ME ANYTHING •</footer>
    </section>
  );
}
