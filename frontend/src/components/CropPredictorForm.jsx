// src/components/CropPredictorForm.jsx
import React, { useState } from 'react';
import './CropPredictorForm.css';

const FIELD_METADATA = {
  N: {
    label: "Nitrogen (N)",
    unit: "mg/kg",
    min: 0,
    max: 140,
    step: 1,
    placeholder: "90",
    desc: "Crucial for vegetative leaf growth, stem elongation, and photosynthesis."
  },
  P: {
    label: "Phosphorus (P)",
    unit: "mg/kg",
    min: 5,
    max: 145,
    step: 1,
    placeholder: "42",
    desc: "Aids root development, cell division, and seed/fruit formation."
  },
  K: {
    label: "Potassium (K)",
    unit: "mg/kg",
    min: 5,
    max: 205,
    step: 1,
    placeholder: "43",
    desc: "Increases disease resistance, drought tolerance, and carbohydrate flow."
  },
  temperature: {
    label: "Temperature",
    unit: "°C",
    min: 5,
    max: 45,
    step: 0.1,
    placeholder: "21.5",
    desc: "Influences plant respiration rates, pollination success, and overall growth cycles."
  },
  humidity: {
    label: "Relative Humidity",
    unit: "%",
    min: 10,
    max: 100,
    step: 0.1,
    placeholder: "82.3",
    desc: "Affects plant transpiration and atmospheric moisture exchange."
  },
  ph: {
    label: "Soil pH",
    unit: "pH",
    min: 3.5,
    max: 9.0,
    step: 0.1,
    placeholder: "6.5",
    desc: "Controls availability of essential nutrients to root systems."
  },
  rainfall: {
    label: "Rainfall",
    unit: "mm",
    min: 20,
    max: 300,
    step: 0.1,
    placeholder: "202.9",
    desc: "Primary source of natural hydration. Heavy levels match paddy crops."
  }
};

export default function CropPredictorForm({ onSubmit, onReset, loading }) {
  const [formData, setFormData] = useState({
    N: 70,
    P: 50,
    K: 40,
    temperature: 25.0,
    humidity: 70.0,
    ph: 6.5,
    rainfall: 120.0
  });

  const [activeTooltip, setActiveTooltip] = useState(null);

  const handleInputChange = (field, val) => {
    let parsedVal = parseFloat(val);
    if (isNaN(parsedVal)) {
      parsedVal = '';
    } else {
      // Clamp boundaries
      const { min, max } = FIELD_METADATA[field];
      if (parsedVal < min) parsedVal = min;
      if (parsedVal > max) parsedVal = max;
    }
    setFormData(prev => ({
      ...prev,
      [field]: parsedVal
    }));
  };

  const handleReset = () => {
    setFormData({
      N: 70,
      P: 50,
      K: 40,
      temperature: 25.0,
      humidity: 70.0,
      ph: 6.5,
      rainfall: 120.0
    });
    if (onReset) {
      onReset();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate inputs aren't empty
    for (const key in formData) {
      if (formData[key] === '') return;
    }
    onSubmit(formData);
  };

  return (
    <form className="crop-form glass-panel animate-slide-up" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>Soil & Climate Parameters</h2>
        <p>Fine-tune the sliders or input exact values to generate crop recommendations</p>
      </div>

      <div className="form-grid">
        {Object.entries(FIELD_METADATA).map(([key, meta], idx) => (
          <div 
            key={key} 
            className={`form-card ${key === 'rainfall' ? 'full-width' : ''}`}
            style={{ animationDelay: `${idx * 0.08}s` }}
          >
            <div className="card-header">
              <label htmlFor={key}>{meta.label}</label>
              
              {/* Info Icon and Tooltip */}
              <div 
                className="info-icon-wrapper"
                onMouseEnter={() => setActiveTooltip(key)}
                onMouseLeave={() => setActiveTooltip(null)}
                onClick={() => setActiveTooltip(activeTooltip === key ? null : key)}
              >
                <span className="info-icon">?</span>
                {activeTooltip === key && (
                  <div className="info-tooltip glass-panel animate-fade-in">
                    <p>{meta.desc}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="input-group">
              <input
                type="number"
                id={key}
                min={meta.min}
                max={meta.max}
                step={meta.step}
                value={formData[key]}
                onChange={(e) => handleInputChange(key, e.target.value)}
                required
                className="numeric-input"
              />
              <span className="unit-label">{meta.unit}</span>
            </div>

            <div className="slider-group">
              <input
                type="range"
                min={meta.min}
                max={meta.max}
                step={meta.step}
                value={formData[key] || meta.min}
                onChange={(e) => handleInputChange(key, e.target.value)}
                className="slider-input"
              />
              <div className="slider-labels">
                <span>{meta.min}</span>
                <span>{meta.max}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="form-actions">
        <button 
          type="button" 
          onClick={handleReset} 
          className="btn-reset"
          disabled={loading}
        >
          Reset Inputs
        </button>
        <button 
          type="submit" 
          className={`btn-submit ${loading ? 'is-loading' : ''}`}
          disabled={loading}
        >
          {loading ? (
            <span className="loader-container">
              <span className="spinner" />
              Analyzing Soil...
            </span>
          ) : (
            "Recommend Cultivation Match"
          )}
        </button>
      </div>
    </form>
  );
}
