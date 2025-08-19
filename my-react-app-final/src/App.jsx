import { useState, useEffect } from 'react';
import Contact from './Contact.jsx';
import About from './About.jsx';
import TodoList from './TodoList.jsx';

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load dark mode preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme) {
      setIsDarkMode(JSON.parse(savedTheme));
    }
  }, []);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    document.body.style.backgroundColor = isDarkMode ? '#1a1a1a' : '#ffffff';
    document.body.style.color = isDarkMode ? '#ffffff' : '#000000';
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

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
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      textAlign: 'center', 
      padding: '20px',
      minHeight: '100vh',
      backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
      color: isDarkMode ? '#ffffff' : '#000000',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>🌟 Soo dhawoow TodoList App-ka! 🌟</h1>
        <button 
          onClick={toggleDarkMode}
          style={{
            padding: '10px 15px',
            backgroundColor: isDarkMode ? '#fff' : '#1a1a1a',
            color: isDarkMode ? '#000' : '#fff',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          title={isDarkMode ? 'Iftiinka Soo Shid' : 'Gudcurka Soo Shid'}
        >
          {isDarkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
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