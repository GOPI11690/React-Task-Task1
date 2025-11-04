import React,{useState} from 'react';
import Header from './components/Header';
import WeatherCard from './components/WeatherCard';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
      <div className={darkMode ? 'dark' : 'light'}>
        <div className='App'>
          
        <Header />
        <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Dark Mode
      </button>
        <main>
          <WeatherCard />
        </main>
        </div>
        
      </div>
  );
}

export default App;