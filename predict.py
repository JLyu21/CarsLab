from pathlib import Path

import pandas as pd
from joblib import load


MODEL_PATH = Path("models/car_0_60_model.joblib")


def get_number(prompt):
    while True:
        value = input(prompt)
        try:
            return float(value)
        except ValueError:
            print("Please enter a number.")


def main():
    if not MODEL_PATH.exists():
        print("No trained model found.")
        print("Run this first: python train_model.py")
        return

    model = load(MODEL_PATH)

    print("Enter car details to predict 0-60 mph time.")
    horsepower = get_number("Horsepower: ")
    torque = get_number("Torque: ")
    weight_lbs = get_number("Weight in pounds: ")
    drivetrain = input("Drivetrain (FWD, RWD, AWD, or 4WD): ").strip().upper()
    fuel_type = input("Fuel type (gasoline, hybrid, or electric): ").strip().lower()

    car = pd.DataFrame(
        [
            {
                "horsepower": horsepower,
                "torque": torque,
                "weight_lbs": weight_lbs,
                "drivetrain": drivetrain,
                "fuel_type": fuel_type,
            }
        ]
    )

    prediction = model.predict(car)[0]

    print(f"Predicted 0-60 mph time: {prediction:.2f} seconds")


if __name__ == "__main__":
    main()
