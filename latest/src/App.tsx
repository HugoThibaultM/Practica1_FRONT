// src/App.tsx
import { useState } from 'react';
// IMPORTANTE: fíjate en el "type" antes de Lesson para quitar el error rojo
import { getRandomLesson } from './api/api';
import type { Lesson } from './api/api';
import './App.css';

function App() {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchNewLesson = async () => {
    setLoading(true);
    const data = await getRandomLesson();
    if (data) {
      setLesson(data);
    }
    setLoading(false);
  };

  const lessonText = lesson?.lesson || lesson?.text || "";

  return (
    <div className="retro-body">
      {/* CABECERA */}
      <header className="header">
        <div className="url-text">HTTPS://WWW.THESOLAROPPOSITES.COM/</div>
        <h1 className="main-title">LESSONALYZER</h1>
        <h2 className="subtitle">Welcome to our web-site.</h2>
        <div className="caution-tape"></div>
      </header>

      {/* CONTENIDO PRINCIPAL (3 Columnas) */}
      <main className="main-content">
        
        {/* Columna Izquierda: Anuncio del coche */}
        <aside className="sidebar-left">
          <div className="ad-container">
            <h3 className="ad-title">BUY<br/>KORVO'S<br/>CAR!*</h3>
            <div className="rainbow-arrow">▼</div>
            <div className="car-image-box">
              {/* Pon la ruta de tu imagen real si la tienes */}
              <div className="car-placeholder">🚙</div> 
              <span className="sold-text">SOLD!</span>
            </div>
            <p className="tiny-text">*WHILE SUPPLIES LAST</p>
          </div>
        </aside>

        {/* Centro: El botón morado de la lección */}
        <section className="center-action">
          <button 
            className="purple-button" 
            onClick={fetchNewLesson} 
            disabled={loading}
          >
            <span className="corner top-left">click here<br/>first</span>
            <span className="corner top-right">click here<br/>first</span>
            <span className="corner bottom-left">click here<br/>first</span>
            <span className="corner bottom-right">click here<br/>first</span>

            <div className="button-content">
              {loading ? (
                <h2 className="click-here-text">Loading...</h2>
              ) : lesson ? (
                <div className="lesson-result">
                  <h3 style={{ color: '#ffff00' }}>Lesson #{lesson?.id || '?'}</h3>
                  <p>{lessonText}</p>
                </div>
              ) : (
                <>
                  <h2 className="click-here-text">Click Here</h2>
                  <p className="learn-text">To learn your lesson</p>
                </>
              )}
            </div>
          </button>
        </section>

        {/* Columna Derecha: Imagen de la familia */}
        <aside className="sidebar-right">
          <div className="family-container">
             {/* Pon la ruta de tu imagen real si la tienes */}
            <div className="family-placeholder">👽 PUPA & FAMILY 👽</div>
            <p className="site-credit">* THIS SITE DESIGNED BY THE<br/>SOLAR OPPOSITES</p>
          </div>
        </aside>

      </main>

      {/* BANNER 420 BAD GATEWAY */}
      <div className="bad-gateway-banner">
        <div className="siren">🚨</div>
        <div className="gateway-text">
          <h3>420 Bad Gateway</h3>
          <hr className="gateway-line" />
          <p>the web server is temporary overloaded and can't process your request</p>
        </div>
        <div className="pupa-coin">
          <span className="now-accepting">NOW ACCEPTING</span>
          <div className="coin-graphic">
            <div className="coin">🪙</div>
            <span>PUPA<br/>COIN</span>
          </div>
        </div>
      </div>

      {/* FUEGO AL FINAL */}
      <div className="fire-footer"></div>
    </div>
  );
}

export default App;