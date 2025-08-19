import { useState } from 'react';
import Contact from './Contact.jsx';
import About from './About.jsx';
import TodoList from './TodoList.jsx';

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleCount() {
    setCount(count + 1);
  }

  function handleLogin() {
    if (name.trim() && age.trim()) {
      setIsLoggedIn(true);
    }
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setName('');
    setAge('');
  }

  return (
    <div>
      <h1>Ku Soo Dhawow Casharka React!</h1>
      <p>Tani waa casharkii ugu horreeyay ee React.</p>
      
      {!isLoggedIn ? (
        <div style={{ border: '2px solid #ccc', padding: '20px', margin: '20px 0', borderRadius: '10px' }}>
          <h3>Gali Macluumaadkaaga</h3>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="text"
              placeholder="Magacaaga geli"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ padding: '10px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="number"
              placeholder="Da'daada geli"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              style={{ padding: '10px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>
          <button 
            onClick={handleLogin}
            style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            Soo Gal
          </button>
        </div>
      ) : (
        <div style={{ border: '2px solid #28a745', padding: '20px', margin: '20px 0', borderRadius: '10px', backgroundColor: '#f8fff8' }}>
          <h3>Ku soo dhawow, {name}! 🎉</h3>
          <p>Da'daadu waa: {age} sano</p>
          <p>Tiradaada riixitaanka: {count}</p>
          <button 
            onClick={handleLogout}
            style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '10px' }}
          >
            Ka Bax
          </button>
          <button onClick={handleCount}>Waxaan riixay {count} jeer</button>
        </div>
      )}

      {isLoggedIn && <TodoList />}
      
      <About 
        appName="Casharka React" 
        version="Nooca 1.0" 
        creator="Ardayga React"
      />
      
      <Contact />
    </div>
  );
}

export default App;

