# CarsLab

CarsLab is a beginner-friendly Python machine learning project that predicts a car's 0-60 mph time.

This project currently includes Phase 1, Phase 2, and Phase 3.

It uses:

- Python
- pandas
- scikit-learn
- FastAPI
- React
- Vite
- A generated CSV dataset with 10,000 realistic sample car/year/trim rows
- A RandomForestRegressor model

## Project Structure

```text
CarsLab/
|-- data/
|   `-- cars.csv
|-- backend/
|   |-- __init__.py
|   `-- main.py
|-- frontend/
|   |-- index.html
|   |-- package.json
|   |-- vite.config.js
|   `-- src/
|       |-- App.jsx
|       |-- main.jsx
|       `-- styles.css
|-- models/
|   `-- car_0_60_model.joblib
|-- predict.py
|-- requirements.txt
|-- train_model.py
`-- README.md
```

The `models/car_0_60_model.joblib` file is created after you train the model.

## Dataset

The dataset is stored in `data/cars.csv`.

Each row has:

- `name`
- `horsepower`
- `torque`
- `weight_lbs`
- `drivetrain`
- `fuel_type`
- `zero_to_sixty`

## Setup

Create and activate a virtual environment:

```bash
python -m venv .venv
```

On Windows PowerShell:

```bash
.\.venv\Scripts\Activate.ps1
```

On macOS or Linux:

```bash
source .venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

## Train the Model

Run:

```bash
python train_model.py
```

This trains a RandomForestRegressor and saves the model to:

```text
models/car_0_60_model.joblib
```

## Make a Prediction

After training the model, run:

```bash
python predict.py
```

Then enter values like:

```text
Horsepower: 300
Torque: 320
Weight in pounds: 3600
Drivetrain (FWD, RWD, AWD, or 4WD): RWD
Fuel type (gasoline, hybrid, or electric): gasoline
```

The script will print a predicted 0-60 mph time.

## Run the Backend

Train the model first if you have not already:

```bash
python train_model.py
```

Start the FastAPI backend:

```bash
python -m uvicorn backend.main:app --reload
```

The API will run at:

```text
http://127.0.0.1:8000
```

Open the automatic API docs in your browser:

```text
http://127.0.0.1:8000/docs
```

### Backend Endpoints

Get all cars from the CSV dataset:

```text
GET /cars
```

Predict a 0-60 mph time:

```text
POST /predict
```

Example JSON body:

```json
{
  "horsepower": 300,
  "torque": 320,
  "weight_lbs": 3600,
  "drivetrain": "RWD",
  "fuel_type": "gasoline"
}
```

Example response:

```json
{
  "zero_to_sixty": 4.94
}
```

## Run the Frontend Website

The React frontend needs the FastAPI backend to be running first.

In your first terminal, from the main project folder:

```bash
python train_model.py
python -m uvicorn backend.main:app --reload
```

Keep that terminal open.

In a second terminal, from the main project folder:

```bash
cd frontend
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```

If PowerShell blocks `npm`, use `npm.cmd` instead:

```bash
cd frontend
npm.cmd install
npm.cmd run dev -- --host 127.0.0.1 --port 5173
```

Open the frontend website in your browser:

```text
http://127.0.0.1:5173
```

The frontend will:

- Load all cars from `GET /cars`
- Let you select a primary car
- Let you compare two cars side by side
- Let you tune horsepower and weight for both cars independently
- Show stylized car visuals, specs, and real 0-60 mph times
- Load real car photos from Wikipedia/Wikimedia for the selected cars when available
- Let you adjust horsepower and weight with sliders
- Call `POST /predict` when sliders change
- Show a clear real 0-60 mph vs predicted 0-60 mph result box
- Let you enter a custom car on the spot and predict its 0-60 mph time

The dataset keeps the original columns:

```text
name, horsepower, torque, weight_lbs, drivetrain, fuel_type, zero_to_sixty
```

Model years are included inside the `name` field, for example:

```text
2024 Audi R8 V10 Performance Carbon
```

This keeps the beginner-friendly backend and model code from breaking. The 10,000 rows are realistic generated learning data, not a verified production automotive database.

## Notes

This is a small learning project, so the predictions are only rough estimates. A real production model would need a much larger and cleaner dataset.
