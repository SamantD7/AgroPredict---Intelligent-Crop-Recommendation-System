# 🌿 AgroPredict — Precision Agriculture Decision Framework

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)](https://render.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

**AgroPredict** is a production-ready, highly interactive machine learning web application designed to recommend the optimal crop type for cultivation. By analyzing soil chemistry parameters and meteorological readings, the platform matches them against 22 distinct crop profiles to help farmers and agronomists maximize agricultural yields.

---

## ✨ Features

- 🎭 **Dynamic Theme Adaptation**: The application dynamically morphs its primary HSL gradient color scheme, banners, and glows to reflect the recommended crop (e.g. coffee-browns for coffee, vibrant leaf-greens for rice, crimson-reds for apples).
- 🍃 **Interactive Canvas Backgrounds**: A performance-optimized canvas renders floating leaves and seed pollen that sway with virtual wind vectors and react dynamically to mouse cursor coordinates.
- 🌗 **Light/Dark Mode Toggler**: Floating controls with micro-animated Sun/Moon SVG icons, shifting the interface between a fresh, sunny agricultural aesthetic and a deep, bioluminescent forest layout.
- 🎚️ **Glassmorphic Dual Controls**: Input panels featuring synchronized sliders and text inputs, paired with agricultural tooltips detailing the biological purpose of each parameter (e.g., Nitrogen for vegetative leaf growth).
- 📊 **Suitability Comparison Dashboard**: Visualizes soil metrics against botanical ideals using horizontal ranges and markers, highlighting deficiencies, excesses, and ideal margins.

---

## 🏗️ Architecture & Project Structure

The project decouples frontend and backend environments:

```
crop_prediction/
├── server.py                        # FastAPI backend application
├── crop_recommendation_model.pkl    # Trained Random Forest classifier
├── requirements.txt                 # Backend Python dependencies
└── frontend/                        # React web application
    ├── index.html                   # Entry HTML with SEO metadata
    ├── package.json                 # Frontend dependencies (React, Vite)
    ├── vite.config.js               # Vite compilation rules
    └── src/
        ├── main.jsx                 # Client entry script
        ├── App.jsx                  # Main interface logic & state hooks
        ├── index.css                # Global design system & theme tokens
        ├── components/
        │   ├── BackgroundAnimation  # HTML5 Canvas particles & wind forces
        │   ├── ThemeToggle          # Sun/Moon mode toggler
        │   ├── CropPredictorForm    # Sliders, parameters, and inputs
        │   └── CropDetails          # Soil ideal comparative analytics
        └── data/
            └── cropData.js          # Agronomic ideals and crop details
```

---

## 🧬 Machine Learning & Soil Parameters

The system utilizes a **Random Forest Classifier** to evaluate soil compositions and weather indexes. The model expects the following features:

| Parameter | Type | Metric Unit | Operational Range | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Nitrogen (N)** | Chemical | mg/kg | 0 – 140 | Supports foliage growth and photosynthesis |
| **Phosphorus (P)** | Chemical | mg/kg | 5 – 145 | Supports root division and fruit setting |
| **Potassium (K)** | Chemical | mg/kg | 5 – 205 | Protects from drought and diseases |
| **Temperature** | Climate | °C | 5°C – 45°C | Regulates metabolic and transpiration rates |
| **Humidity** | Climate | % | 10% – 100% | Regulates foliage moisture retention |
| **Soil pH** | Chemical | pH | 3.5 – 9.0 | Determines root nutrient availability |
| **Rainfall** | Climate | mm | 20mm – 300mm | Natural hydration levels for crop varieties |

---

## 🌾 Supported Crops (22 Categories)

```
🌾 Rice        🌽 Maize        🧆 Chickpea     🫘 Kidneybeans   🌱 Pigeonpeas   
🍂 Mothbeans   🫛 Mungbean     🍲 Blackgram    🥣 Lentil       🍅 Pomegranate  
🍌 Banana      🥭 Mango        🍇 Grapes       🍉 Watermelon    🍈 Muskmelon    
🍎 Apple       🍊 Orange       🍈 Papaya       🥥 Coconut      ☁️ Cotton       
🌾 Jute        ☕ Coffee
```

---

## 🚀 Local Setup & Installation

### 1. Run the FastAPI Backend
Ensure Python 3.9+ is installed.

```bash
# Install required Python dependencies
pip install -r requirements.txt

# Run the FastAPI server locally
python server.py
```
*The backend will boot up at `http://127.0.0.1:8000`.*

### 2. Run the React Frontend
Make sure Node.js (v18+) is installed.

```bash
# Navigate to the frontend folder
cd frontend

# Install package dependencies
npm install

# Run the local development server
npm run dev
```
*The frontend will run at `http://localhost:5173/`.*

---

## ☁️ Deployment Guidelines

### 1. FastAPI Backend (Render / Railway)
- **Runtime**: Python 3
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`
- *Note: `server.py` is configured to read dynamic host ports automatically in production environments.*

### 2. React Frontend (Vercel / Netlify)
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Root Directory**: `frontend`
- **Environment Variables**: Add `VITE_API_URL` set to your deployed backend domain (e.g. `https://your-api.onrender.com`).
