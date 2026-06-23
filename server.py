# server.py

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import joblib
import uvicorn
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the model
crop_model = joblib.load("crop_recommendation_model.pkl")

# FIX: Ensure these match your EXACT column headers from Crop_recommendation.csv
# Usually they are exactly: ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
FEATURE_NAMES = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']

class CropInputs(BaseModel):
    N: float
    P: float
    K: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float

@app.post("/predict")
def predict_crop(data: CropInputs):
    try:
        # 1. Convert incoming validation schema to a standard dictionary
        input_dict = data.model_dump()
        
        # 2. Force conversion into a 2D Dataframe with strict column rules
        input_df = pd.DataFrame([input_dict], columns=FEATURE_NAMES)
        
        # 3. Process prediction
        prediction = crop_model.predict(input_df)[0]
        
        return {
            "status": "success",
            "recommended_crop": str(prediction)
        }
    except Exception as err:
        # This will print the EXACT reason it failed into your terminal log!
        print(f"-> EXCEPTION CAUGHT IN SERVER: {str(err)}")
        raise HTTPException(status_code=500, detail=str(err))

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)