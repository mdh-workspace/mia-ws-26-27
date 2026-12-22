import { FormEvent, useState } from 'react';
import type { Go } from '../App';
import { Header, Mia } from '../components';
import { rooms, directions } from '../data';

const suggestions = ['Where is the nearest toilet?', 'What’s on in 1.46 today?', 'Where is Student Support?'];

export default function Chat({ go, question = 'Where is room 1.46?' }: { go: Go; question?: string }) {
  const [asked, setAsked] = useState(question);
  const [draft, setDraft] = useState('');
  const [vote, setVote] = useState<'Yes' | 'No'>();
  const room = rooms.find(r => asked.toLowerCase().startsWith('where') && asked.includes(r));

  const ask = (q: string) => { setAsked(q); setDraft(''); setVote(undefined); };
  const submit = (e: FormEvent) => { e.preventDefault(); if (draft.trim()) ask(draft.trim()); };

  return (
    <section>
      <Header go={go} />
      <div className="side"><Mia size={120} /><p className="status">● MIA IS ANSWERING</p></div>
      <div className="chat">
        <p className="bubble">{asked}</p>
        <article className="answer">
          <h2 className="blue">{room ? `ROOM ${room}` : 'MIA'}</h2>
          <p>{room ? directions(room) : 'This is a demo without a backend, so I can only answer room questions. Please ask at reception.'}</p>
          <div className="row">
            {room && <button className="pill" onClick={() => go({ name: 'map', room })}>📍 Show on map</button>}
            <span className="grow" />Helpful?
            {(['Yes', 'No'] as const).map(v => (
              <button key={v} className={`pill ${vote === v ? 'dark' : ''}`} onClick={() => setVote(v)}>{v}</button>
            ))}
          </div>
        </article>
        <div className="row">{suggestions.map(s => <button key={s} className="chip" onClick={() => ask(s)}>{s}</button>)}</div>
        <form className="row" onSubmit={submit}>
          <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Type another question…" aria-label="Your question" />
          <button className="pill primary">{draft ? 'SEND' : '🎙 TAP TO TALK'}</button>
        </form>
      </div>
      <p className="note">🔒 Nothing is saved. This conversation clears after the session.</p>
    </section>
  );
}
