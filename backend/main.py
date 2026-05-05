from pathlib import Path
from functools import lru_cache

import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from joblib import load
from pydantic import BaseModel


PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = PROJECT_ROOT / "data" / "cars.csv"
MODEL_PATH = PROJECT_ROOT / "models" / "car_0_60_model.joblib"


app = FastAPI(title="CarLab API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CarPredictionInput(BaseModel):
    horsepower: float
    torque: float
    weight_lbs: float
    drivetrain: str
    fuel_type: str


@lru_cache(maxsize=1)
def load_model():
    if not MODEL_PATH.exists():
        raise FileNotFoundError("Model not found. Run python train_model.py first.")

    return load(MODEL_PATH)


@lru_cache(maxsize=1)
def load_cars():
    cars = pd.read_csv(DATA_PATH)
    return cars.to_dict(orient="records")


@app.get("/cars")
def get_cars():
    return load_cars()


@app.post("/predict")
def predict_zero_to_sixty(car: CarPredictionInput):
    model = load_model()

    car_data = pd.DataFrame(
        [
            {
                "horsepower": car.horsepower,
                "torque": car.torque,
                "weight_lbs": car.weight_lbs,
                "drivetrain": car.drivetrain.upper(),
                "fuel_type": car.fuel_type.lower(),
            }
        ]
    )

    prediction = model.predict(car_data)[0]

    return {
        "zero_to_sixty": round(float(prediction), 2),
    }
