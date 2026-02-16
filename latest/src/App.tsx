import { useState } from 'react';
import { getRandomLesson } from './api/api';
import type { Lesson } from './api/api';
import './App.css';

function App() {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [showPrivateImage, setShowPrivateImage] = useState<boolean>(false);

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
    <div id="app">
      {/* Contenedor del fuego fijo abajo */}
      <div id="fire-container"></div>

      <div id="main">
        {/* Imagen secreta (solo se muestra al hacer clic en el enlace roto) */}
        {showPrivateImage && (
          <div id="private-image-container" onClick={() => setShowPrivateImage(false)}>
             {/* Usa la imagen de la familia real o un pupa si la tienes */}
            <img id="private-pupa" src="/fam-photo.e34b51ca.png" alt="Private" />
            <div id="image-closer">X</div>
          </div>
        )}

        <div id="main-container">
          
          {/* ENLACE ROTO */}
          <div id="private-link-container">
            <div id="private-link-object">
              <span id="private-link-text">Private Link:</span><br />
              <div id="private-link-lost-image" onClick={() => setShowPrivateImage(true)} style={{cursor: 'pointer'}}>
                <img id="lost-img-thumb" src="/broken-image-icon.92d4496e.png" alt="broken" />
                <span id="private-link-url">photo_20201208_235917.jpeg</span>
              </div>
            </div>
          </div>

          {/* CABECERA */}
          <header id="solar-opposites-header">
            <img id="header-img" src="/header-image.4a423608.png" alt="Lessonalyzer" />
          </header>
          
          <img className="caution-rule" src="/caution-tape.png" alt="Caution tape" style={{ width: '100%', height: '10px' }} />

          <div id="content-flex-container">
            <div id="content-inner-flex-container">
              
              {/* CENTRO: EL BOTÓN MORADO */}
              <div id="button-flex-container" onClick={fetchNewLesson}>
                <img id="button-img-desktop" src="/button-desktop.6ff93e26.png" alt="Button Background" />
                
                <div id="click-alerts">
                  <h3 className="corner top-left">click here<br/>first</h3>
                  <h3 className="corner top-right">click here<br/>first</h3>
                  <h3 className="corner bottom-left">click here<br/>first</h3>
                  <h3 className="corner bottom-right">click here<br/>first</h3>
                </div>

                <div id="lesson-prompt">
                  {loading ? (
                    <h1>Loading...</h1>
                  ) : lesson ? (
                    <>
                      <h1 id="lesson-number">Lesson #{lesson?.id || '?'}</h1>
                      <h2 id="lesson-text">{lessonText}</h2>
                      <div id="socials-container">
                        <span style={{ color: '#ff0', marginRight: '10px', fontFamily: 'monospace' }}>share with your human friends</span>
                        <img id="share-with-friends-2" src="/share-with-friends.161d506d.png" alt="arrow" />
                        <a href="#"><img src="/fb-logo.96f2b976.png" alt="Facebook" style={{ width: '30px', margin: '0 5px' }} /></a>
                        <a href="#"><img src="/twitter-logo.ebe3c4fc.png" alt="Twitter" style={{ width: '30px', margin: '0 5px' }} /></a>
                      </div>
                    </>
                  ) : (
                    <>
                      <h1>Click Here</h1>
                      <h2>To learn your lesson</h2>
                    </>
                  )}
                </div>
              </div>

              {/* IZQUIERDA: ANUNCIO DEL COCHE */}
              <div id="korvo-ad-flex-container">
                <img id="car-flash-desktop" src="/korvo-ad-car-flash-desktop.68ee3696.png" alt="Buy Korvo's Car!" />
                <img id="arrow-1" className="arrow" src="/rainbow-arrow.01646803.gif" alt="Arrow" />
                <img id="auction-listing-desktop" src="/car-sold-desktop.77eb8a85.png" alt="Car Sold" />
              </div>

              {/* DERECHA: FOTO FAMILIA */}
              <div id="web-design-expert-container">
                <img id="fam-headshot" src="/fam-photo.e34b51ca.png" alt="The Solar Opposites" />
                <p id="web-design-credits">* THIS SITE DESIGNED BY THE<br/>SOLAR OPPOSITES</p>
              </div>

            </div>
          </div>

          <img id="bottom-caution-rule" className="caution-rule" src="/caution-tape.png" alt="Caution tape" style={{ width: '100%', height: '10px' }} />

          {/* BANNER 420 BAD GATEWAY */}
          <div id="pupa-coin-container">
             <img id="alert-emoji" src="/emoji.22bec09e.png" alt="Alert" />
             <img id="bad-gateway" src="/bad-gateway.f924a563.png" alt="420 Bad Gateway" />
             <img id="accepting-pupa-coin-desktop" src="/pupa-coin-desktop.c108aeaf.gif" alt="Pupa Coin" />
          </div>

          {/* FOOTER LINKS */}
          <div id="compliance-container">
             <a href="#">Terms of Service</a>
             <a href="#">Privacy Policy</a>
             <a href="#">Your California Privacy Rights</a>
             <a href="#">About Ads</a>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;