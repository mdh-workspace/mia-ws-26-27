import { useState } from 'react';
import type { Go } from '../App';
import { Header } from '../components';

const faqs: Record<string, [string, string][]> = {
  'FIRST WEEKS': [
    ['Where do I get my student ID?', 'At Student Support, room [ROOM], [HOURS]. Bring your enrolment confirmation and a photo ID.'],
    ['How do I get on the Wi-Fi?', '[Add Wi-Fi answer]'],
    ['Where can I print?', '[Add printing answer]'],
    ['Who do I ask about my timetable?', '[Add timetable contact]'],
    ['When are the semester breaks?', '[Add semester dates]'],
  ],
  'ROOMS & CAMPUS': [['Where is the kitchen?', '[Add answer]']],
  'DOCUMENTS & ID': [['How do I get an enrolment certificate?', '[Add answer]']],
  INTERNATIONAL: [['Who helps with visa questions?', '[Add answer]']],
  EXAMS: [['How do I register for an exam?', '[Add answer]']],
};

export default function Faq({ go }: { go: Go }) {
  const [topic, setTopic] = useState('FIRST WEEKS');
  const [open, setOpen] = useState(0);
  return (
    <section>
      <Header go={go} />
      <div className="topics">
        <h1 className="title">ASKED<strong className="blue">A LOT.</strong></h1>
        {Object.keys(faqs).map(t => (
          <button key={t} className={`pill ${t === topic ? 'dark' : ''}`} onClick={() => { setTopic(t); setOpen(0); }}>
            {t}<span>{faqs[t].length}</span>
          </button>
        ))}
      </div>
      <div className="questions">
        {faqs[topic].map(([q, a], i) => (
          <article key={q} className={i === open ? 'open' : ''}>
            <button aria-expanded={i === open} onClick={() => setOpen(i === open ? -1 : i)}>{q}<span>{i === open ? '−' : '+'}</span></button>
            {i === open && <p>{a}</p>}
          </article>
        ))}
        <button className="pill primary" onClick={() => go({ name: 'chat' })}>🎙 NOT HERE? ASK MIA</button>
      </div>
    </section>
  );
}
