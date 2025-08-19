import { useState } from 'react';
import Contact from './Contact.jsx';
import About from './About.jsx';

function App() {
  const [count, setCount] = useState(0);

  function handleCount() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Ku Soo Dhawow Casharka React!</h1>
      <p>Tani waa casharkii ugu horreeyay ee React.</p>
      
      <About 
        appName="Casharka React" 
        version="Nooca 1.0" 
        creator="Ardayga React"
      />
      
      <Contact />
      
      <button onClick={handleCount}>Waxaan riixay {count} jeer</button>
    </div>
  );
}

export default App;

