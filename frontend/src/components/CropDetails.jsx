// src/components/CropDetails.jsx
import React from 'react';
import { cropDatabase } from '../data/cropData';
import './CropDetails.css';

export default function CropDetails({ cropKey, inputs }) {
  const cropNormalized = cropKey ? cropKey.toLowerCase().replace(/[^a-z]/g, '') : '';
  const crop = cropDatabase[cropNormalized] || {
    name: cropKey || "Unknown Crop",
    scientificName: "Unknown Species",
    emoji: "🌱",
    theme: {
      primary: "#10b981",
      gradient: "linear-gradient(135deg, #022c22 0%, #115e59 100%)",
      glow: "rgba(16, 185, 129, 0.2)"
    },
    description: "Your soil and climate parameters suggest this crop for optimal yields. Ensure proper testing and follow standard regional guidelines.",
    ideal: { N: 50, P: 50, K: 50, temp: 25, humidity: 65, ph: 6.5, rainfall: 100 },
    tips: [
      "Consult local agricultural extension offices for specific soil treatment rules.",
      "Manage water levels based on current weather forecasts.",
      "Perform organic fertilization to enrich nitrogen fixation."
    ]
  };

  // Helper to compute comparison status and percentages
  const getMetricAnalysis = (field, current, ideal) => {
    const diff = Math.abs(current - ideal);
    let pctDiff = (diff / ideal) * 100;
    if (ideal === 0) pctDiff = current === 0 ? 0 : 100;

    let status = "ideal"; // green
    let label = "Ideal Range";
    
    if (pctDiff > 35) {
      if (current < ideal) {
        status = "low"; // blue/amber
        label = "Deficient";
      } else {
        status = "high"; // red
        label = "Excessive";
      }
    } else if (pctDiff > 12) {
      status = "moderate"; // yellow
      label = "Adequate";
    }

    // Return current percentage coordinate for slider visual (cap between 0-100)
    // Assume scale is twice the ideal value for visual representation
    const maxVal = ideal * 2;
    const percentage = Math.min((current / maxVal) * 100, 100);
    const idealPercentage = 50; // Ideal sits right in the middle (50%) of our comparative bar

    return { status, label, percentage, idealPercentage };
  };

  const metricsList = [
    { key: 'N', label: 'Nitrogen (N)', current: inputs.N, ideal: crop.ideal.N, unit: 'mg/kg' },
    { key: 'P', label: 'Phosphorus (P)', current: inputs.P, ideal: crop.ideal.P, unit: 'mg/kg' },
    { key: 'K', label: 'Potassium (K)', current: inputs.K, ideal: crop.ideal.K, unit: 'mg/kg' },
    { key: 'temp', label: 'Temperature', current: inputs.temperature, ideal: crop.ideal.temp, unit: '°C' },
    { key: 'humidity', label: 'Humidity', current: inputs.humidity, ideal: crop.ideal.humidity, unit: '%' },
    { key: 'ph', label: 'Soil pH', current: inputs.ph, ideal: crop.ideal.ph, unit: 'pH' },
    { key: 'rainfall', label: 'Rainfall', current: inputs.rainfall, ideal: crop.ideal.rainfall, unit: 'mm' }
  ];

  return (
    <div 
      className="crop-details glass-panel animate-slide-up"
      style={{ 
        '--crop-primary': crop.theme.primary,
        '--crop-glow': crop.theme.glow,
        '--crop-gradient': crop.theme.gradient
      }}
    >
      {/* Thematic Header */}
      <div className="crop-banner">
        <div className="banner-glow" />
        <div className="crop-emoji-wrapper animate-float">
          {crop.emoji}
        </div>
        <div className="crop-header-text">
          <span className="badge">OPTIMAL MATCH</span>
          <h2>{crop.name}</h2>
          <p className="scientific-name">{crop.scientificName}</p>
        </div>
      </div>

      <div className="details-body">
        {/* Description section */}
        <section className="info-section">
          <h3>Botanical Overview</h3>
          <p>{crop.description}</p>
        </section>

        {/* Soil/Climate Comparison Dashboard */}
        <section className="analysis-section">
          <h3>Soil & Climate Suitability</h3>
          <p className="section-subtitle">Comparing your parameters against ideal levels for {crop.name}</p>
          
          <div className="metrics-dashboard">
            {metricsList.map((m) => {
              const analysis = getMetricAnalysis(m.key, m.current, m.ideal);
              return (
                <div key={m.key} className="metric-row">
                  <div className="metric-row-meta">
                    <span className="metric-name">{m.label}</span>
                    <span className={`metric-badge is-${analysis.status}`}>
                      {analysis.label}
                    </span>
                  </div>

                  <div className="comparison-slider-container">
                    <div className="slider-bar-bg">
                      {/* Ideal Zone Highlight */}
                      <div className="ideal-zone" style={{ left: '40%', width: '20%' }} />
                      
                      {/* Ideal Indicator Anchor */}
                      <div 
                        className="marker ideal-marker" 
                        style={{ left: `${analysis.idealPercentage}%` }}
                        title={`Ideal: ${m.ideal} ${m.unit}`}
                      >
                        <span className="marker-label">Ideal</span>
                      </div>

                      {/* Current User Input Indicator Anchor */}
                      <div 
                        className={`marker current-marker is-${analysis.status}`} 
                        style={{ left: `${analysis.percentage}%` }}
                        title={`Your soil: ${m.current} ${m.unit}`}
                      >
                        <span className="marker-value">{m.current}</span>
                      </div>
                    </div>
                  </div>

                  <div className="metric-row-footer">
                    <span>Soil Level: <strong>{m.current} {m.unit}</strong></span>
                    <span>Ideal: <strong>{m.ideal} {m.unit}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cultivation Guidance */}
        <section className="guidance-section">
          <h3>Cultivation Recommendations</h3>
          <ul className="tips-list">
            {crop.tips.map((tip, idx) => (
              <li key={idx}>
                <span className="bullet-point">✦</span>
                <p>{tip}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
