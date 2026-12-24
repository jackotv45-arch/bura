import React, { useEffect, useState } from 'react';

export function BuraScene() {
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    // The original WebGL engine attaches its controls after this markup mounts.
    import('./engine/bura.js').catch(() => setLoadError(true));
  }, []);

  return (
    <main>
      <section className="track" id="hero" data-section="hero" aria-label="BURA One snowboard goggle">
        <div className="stage" id="stage">
          <canvas id="gl" aria-hidden="true" />
          <div className="fade">
            <header className="top in">
              <span className="mark">BURA</span>
              <p className="vis"><span className="v" id="vis">Visibility 30 m</span></p>
            </header>
          </div>
          <p className="note v">This page draws a 3D mountain in WebGL 2, which this browser has turned off.</p>
          <div className="fade">
            <div className="bottom in">
              <div className="say">
                <h1>The mountain<br />is still there.</h1>
                <p aria-hidden="true">Told you.</p>
              </div>
              <button className="wear" id="wear" type="button">Put them on</button>
              <div className="buy">
                <div className="info">
                  <div className="v" id="ln">Ember lens</div>
                  <div className="v" id="lp" style={{ opacity: 0.66 }}>Full sun, €260</div>
                </div>
                <div className="lenses" id="lenses" role="group" aria-label="Lens" />
              </div>
            </div>
          </div>
          {loadError && <p className="engine-error v" role="alert">The 3D scene could not be loaded. Please refresh the page.</p>}
        </div>
      </section>
    </main>
  );
}
