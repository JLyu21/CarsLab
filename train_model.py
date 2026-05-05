from pathlib import Path

import pandas as pd
from joblib import dump
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder


DATA_PATH = Path("data/cars.csv")
MODEL_PATH = Path("models/car_0_60_model.joblib")


def main():
    cars = pd.read_csv(DATA_PATH)

    features = [
        "horsepower",
        "torque",
        "weight_lbs",
        "drivetrain",
        "fuel_type",
    ]
    target = "zero_to_sixty"

    X = cars[features]
    y = cars[target]

    numeric_features = ["horsepower", "torque", "weight_lbs"]
    categorical_features = ["drivetrain", "fuel_type"]

    preprocessor = ColumnTransformer(
        transformers=[
            ("categories", OneHotEncoder(handle_unknown="ignore"), categorical_features),
            ("numbers", "passthrough", numeric_features),
        ]
    )

    model = RandomForestRegressor(
        n_estimators=40,
        max_depth=18,
        min_samples_leaf=2,
        random_state=42,
    )

    pipeline = Pipeline(
        steps=[
            ("preprocessor", preprocessor),
            ("model", model),
        ]
    )

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
    )

    pipeline.fit(X_train, y_train)

    predictions = pipeline.predict(X_test)
    error = mean_absolute_error(y_test, predictions)

    MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
    dump(pipeline, MODEL_PATH)

    print("Model trained successfully.")
    print(f"Mean absolute error: {error:.2f} seconds")
    print(f"Saved model to {MODEL_PATH}")


if __name__ == "__main__":
    main()
