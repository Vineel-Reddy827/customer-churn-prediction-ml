from pathlib import Path

import joblib
import pandas as pd


# Project paths
PROJECT_ROOT = Path(__file__).resolve().parent.parent
MODELS_DIR = PROJECT_ROOT / "outputs" / "models"


# Load trained model artifacts
MODEL_PATH = MODELS_DIR / "logistic_regression_model.pkl"
PREPROCESSOR_PATH = MODELS_DIR / "preprocessor.pkl"
SCALER_PATH = MODELS_DIR / "scaler.pkl"


model = joblib.load(MODEL_PATH)
preprocessor = joblib.load(PREPROCESSOR_PATH)
scaler = joblib.load(SCALER_PATH)


# Numerical feature positions in the processed feature matrix
NUMERICAL_FEATURES = [
    "SeniorCitizen",
    "tenure",
    "MonthlyCharges",
    "TotalCharges",
]

# Get processed feature names
PROCESSED_FEATURE_NAMES = list(
    preprocessor.get_feature_names_out()
)

NUMERICAL_FEATURE_INDICES = [
    PROCESSED_FEATURE_NAMES.index(
        f"remainder__{feature}"
    )
    for feature in NUMERICAL_FEATURES
]

def predict_customer(customer_data: dict) -> dict:
    """
    Predict customer churn using the saved ML artifacts.

    Parameters
    ----------
    customer_data : dict
        Raw customer information.

    Returns
    -------
    dict
        Prediction, probability, and risk level.
    """

    customer_df = pd.DataFrame([customer_data])

    # Step 1: Apply preprocessing
    processed_customer = preprocessor.transform(customer_df)

    # Step 2: Copy processed features
    scaled_customer = processed_customer.copy()

    # Step 3: Scale only numerical features
    scaled_customer[:, NUMERICAL_FEATURE_INDICES] = (
        scaler.transform(
            processed_customer[:, NUMERICAL_FEATURE_INDICES]
        )
    )

    # Step 4: Generate prediction
    prediction = model.predict(scaled_customer)[0]

    probability = model.predict_proba(
        scaled_customer
    )[0, 1]

    # Step 5: Convert prediction to readable label
    prediction_label = (
        "Churn" if prediction == 1 else "No Churn"
    )

    # Step 6: Determine risk level
    if probability >= 0.70:
        risk_level = "High Risk"
    elif probability >= 0.40:
        risk_level = "Medium Risk"
    else:
        risk_level = "Low Risk"

    return {
        "prediction": prediction_label,
        "churn_probability": float(probability),
        "risk_level": risk_level,
    }
    
    
if __name__ == "__main__":

    sample_customer = {
        "gender": "Female",
        "SeniorCitizen": 0,
        "Partner": "Yes",
        "Dependents": "No",
        "tenure": 12,
        "PhoneService": "Yes",
        "MultipleLines": "No",
        "InternetService": "Fiber optic",
        "OnlineSecurity": "No",
        "OnlineBackup": "No",
        "DeviceProtection": "No",
        "TechSupport": "No",
        "StreamingTV": "Yes",
        "StreamingMovies": "Yes",
        "Contract": "Month-to-month",
        "PaperlessBilling": "Yes",
        "PaymentMethod": "Electronic check",
        "MonthlyCharges": 85.50,
        "TotalCharges": 1026.00,
    }

    result = predict_customer(sample_customer)

    print("Customer Churn Prediction")
    print("=" * 60)
    print(f"Prediction       : {result['prediction']}")
    print(f"Churn Probability: {result['churn_probability']:.2%}")
    print(f"Risk Level       : {result['risk_level']}")