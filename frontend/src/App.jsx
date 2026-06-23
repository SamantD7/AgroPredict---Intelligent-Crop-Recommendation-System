// src/App.jsx
import React, { useState, useEffect } from 'react';
import BackgroundAnimation from './components/BackgroundAnimation';
import ThemeToggle from './components/ThemeToggle';
import CropPredictorForm from './components/CropPredictorForm';
import CropDetails from './components/CropDetails';

export default function App() {
  // Load initial theme from localStorage or default to dark (since it looks premium!)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('crop-theme') || 'dark';
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [lastInputs, setLastInputs] = useState(null);
  const [error, setError] = useState(null);

  // Sync theme with HTML document class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('crop-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setLastInputs(null);
  };

  const handlePredictionSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setLastInputs(formData);

    // Artificial delay of 1.2s to show off premium analysis animation
    const delayPromise = new Promise(resolve => setTimeout(resolve, 1200));

    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const responsePromise = fetch(`${apiBase}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const [_, response] = await Promise.all([delayPromise, responsePromise]);
      const data = await response.json();

      if (data && data.status === 'success' && data.recommended_crop) {
        setResult(data.recommended_crop);
      } else {
        throw new Error(data.detail || "Received invalid response format from classification server.");
      }
    } catch (err) {
      console.error("Inference fetch error:", err);
      setError(
        "Could not communicate with the machine learning backend. Please ensure the Python server is running (`python server.py` on port 8000)."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Heavy animated background layer */}
      <BackgroundAnimation theme={theme} />

      <div className="app-wrapper">
        <header>
          <div className="brand">
            <span className="brand-logo">🌱</span>
            <div className="brand-text">
              <h1>AgroPredict</h1>
              <p>Precision Agriculture Decision Framework</p>
            </div>
          </div>

          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </header>

        <main className="main-content">
          {/* Left: Input Form */}
          <CropPredictorForm onSubmit={handlePredictionSubmit} onReset={handleReset} loading={loading} />

          {/* Right: Recommendation Dashboard / Welcome Screen */}
          <div className="result-column">
            {loading && (
              <div className="glass-panel loading-status-panel animate-slide-up">
                <div className="dna-loader">
                  <div className="leaf-sprout">🌿</div>
                  <div className="loader-bars">
                    <span className="bar" />
                    <span className="bar" />
                    <span className="bar" />
                  </div>
                </div>
                <h3>Soil Composition Matrix Scanning...</h3>
                <p>Running classification random-forest inference to locate your soil match</p>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="glass-panel welcome-panel animate-slide-up">
                <div className="welcome-graphic">🌍</div>
                <h2>Awaiting Parameters</h2>
                <p>Input soil nutrients and meteorological conditions to predict the ideal crop. The algorithm checks combinations of:</p>
                <div className="feature-badges">
                  <span>Nitrogen (N)</span>
                  <span>Phosphorus (P)</span>
                  <span>Potassium (K)</span>
                  <span>Temperature</span>
                  <span>Humidity</span>
                  <span>pH Level</span>
                  <span>Rainfall</span>
                </div>
                <div className="instruction-box">
                  <h4>How It Works</h4>
                  <ol>
                    <li>Adjust parameters in the left card matching your soil test readings.</li>
                    <li>Hit <strong>Recommend Cultivation Match</strong> to send metrics.</li>
                    <li>View a customized suitability dashboard comparing your levels to ideal plant requirements.</li>
                  </ol>
                </div>
              </div>
            )}

            {!loading && error && (
              <div className="glass-panel error-panel animate-slide-up">
                <div className="error-icon">⚠️</div>
                <h2>Connection Failure</h2>
                <p>{error}</p>
                <div className="reconnect-hint">
                  <strong>Developer Note:</strong>
                  <p>Open your workspace terminal and run the FastAPI server:</p>
                  <code>python server.py</code>
                </div>
              </div>
            )}

            {!loading && result && lastInputs && (
              <CropDetails cropKey={result} inputs={lastInputs} />
            )}
          </div>
        </main>
      </div>

      {/* Styled inline components for welcome, loading, and error states */}
      <style>{`
        .result-column {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .welcome-panel, .loading-status-panel, .error-panel {
          padding: 40px;
          text-align: center;
          border-radius: var(--radius-lg);
          border: 1px solid var(--card-border);
          box-shadow: var(--card-shadow);
          transition: var(--t-smooth);
        }

        .welcome-graphic {
          font-size: 4.5rem;
          margin-bottom: 20px;
          animation: float-gentle 6s ease-in-out infinite;
        }

        .welcome-panel h2 {
          font-size: 1.8rem;
          margin-bottom: 12px;
          color: var(--text-main);
        }

        .welcome-panel p {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .feature-badges {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 32px;
        }

        .feature-badges span {
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.15);
          color: var(--primary-accent);
          padding: 6px 14px;
          border-radius: 99px;
          font-size: 0.8rem;
          font-weight: 700;
          transition: var(--t-smooth);
        }

        .feature-badges span:hover {
          background: var(--primary-accent);
          color: white;
          transform: translateY(-1px);
        }

        .instruction-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--card-border);
          border-radius: var(--radius-md);
          padding: 24px;
          text-align: left;
        }

        .instruction-box h4 {
          font-size: 1rem;
          margin-bottom: 12px;
          color: var(--text-main);
        }

        .instruction-box ol {
          padding-left: 20px;
          font-size: 0.88rem;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        /* Loading panel specific styling */
        .dna-loader {
          margin-bottom: 24px;
          position: relative;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
        }

        .leaf-sprout {
          font-size: 3.5rem;
          margin-bottom: 12px;
          animation: float-gentle 2s ease-in-out infinite;
        }

        .loader-bars {
          display: flex;
          gap: 5px;
        }

        .loader-bars .bar {
          width: 5px;
          height: 18px;
          background-color: var(--primary-accent);
          border-radius: 99px;
          animation: bounce-loader 0.8s ease-in-out infinite alternate;
        }

        .loader-bars .bar:nth-child(2) {
          animation-delay: 0.25s;
        }

        .loader-bars .bar:nth-child(3) {
          animation-delay: 0.5s;
        }

        @keyframes bounce-loader {
          from { transform: scaleY(0.4); }
          to { transform: scaleY(1.4); }
        }

        .loading-status-panel h3 {
          font-size: 1.3rem;
          margin-bottom: 8px;
          color: var(--text-main);
        }

        .loading-status-panel p {
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        /* Error panel styling */
        .error-icon {
          font-size: 4rem;
          margin-bottom: 16px;
        }

        .error-panel h2 {
          color: #ef4444;
          font-size: 1.6rem;
          margin-bottom: 12px;
        }

        .error-panel p {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.5;
          margin-bottom: 20px;
        }

        .reconnect-hint {
          background: rgba(239, 68, 68, 0.05);
          border: 1px dashed rgba(239, 68, 68, 0.2);
          border-radius: var(--radius-md);
          padding: 20px;
          text-align: left;
        }

        .reconnect-hint strong {
          color: #ef4444;
          font-size: 0.88rem;
          display: block;
          margin-bottom: 6px;
        }

        .reconnect-hint p {
          font-size: 0.82rem;
          margin-bottom: 10px;
        }

        .reconnect-hint code {
          display: block;
          background: rgba(0,0,0,0.06);
          padding: 8px 12px;
          border-radius: 4px;
          font-family: monospace;
          font-size: 0.88rem;
          color: var(--text-main);
        }

        :root.dark .reconnect-hint code {
          background: rgba(255,255,255,0.06);
        }
      `}</style>
    </>
  );
}
