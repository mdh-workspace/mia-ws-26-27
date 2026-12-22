import { useState } from 'react';
import Header from './components/Header';
import Menu from './screens/Menu';
import Rooms from './screens/Rooms';

export default function App() {
  const [screen, setScreen] = useState<'menu' | 'rooms'>('menu');

  return (
    <>
      <Header onHome={() => setScreen('menu')} />
      {screen === 'menu' && <Menu onFindRoom={() => setScreen('rooms')} />}
      {screen === 'rooms' && <Rooms />}
    </>
  );
}