# 🚀 Customer Churn Intelligence

> An end-to-end machine learning web application for predicting customer churn probability and identifying customers at risk of leaving.

---

## 📌 Overview

Customer churn is an important business problem for subscription-based organizations. Identifying customers who are likely to leave can help businesses take proactive retention actions and improve customer relationships.

**Customer Churn Intelligence** is a machine learning-powered web application that analyzes customer profile, service, contract, and billing information to generate a customer churn prediction.

The application provides an interactive interface where customer information can be entered and submitted to a FastAPI-based prediction service. The machine learning pipeline processes the information and returns a churn prediction, probability score, and risk classification.

The final result is presented through a modern visual dashboard designed to make the prediction easy to understand.

---

## ✨ Key Features

- 👤 Customer profile information analysis
- 📡 Service subscription analysis
- 💳 Contract and billing information analysis
- 🤖 Machine learning-based churn prediction
- 📊 Churn probability displayed as a percentage
- 🎯 Dynamic probability visualization
- ⚠️ Low, Medium, and High risk classification
- 🖥️ Interactive prediction result card
- ⚡ FastAPI REST API for model inference
- 🔗 JavaScript-based frontend and API integration
- 📱 Responsive and modern user interface
- 🔄 New Prediction functionality for repeated analysis
- 🛡️ Clear prediction and error handling

---

## 🔄 How It Works

The application follows a simple end-to-end prediction workflow:

```text
Customer Information
        ↓
Frontend Input Form
        ↓
JavaScript API Request
        ↓
FastAPI Prediction Endpoint
        ↓
Machine Learning Model
        ↓
Churn Probability
        ↓
Risk Classification
        ↓
Interactive Prediction Result
```

---

## 🧾 Application Sections

### 👤 1. Customer Profile

The application collects basic customer information such as:

- Gender
- Senior Citizen status
- Partner status
- Dependents
- Tenure

### 📡 2. Services

The service section captures information related to the customer's subscribed services, including:

- Phone Service
- Multiple Lines
- Internet Service
- Online Security
- Online Backup
- Device Protection
- Tech Support
- Streaming TV
- Streaming Movies

### 💳 3. Contract & Billing

The application also considers:

- Contract type
- Paperless Billing
- Payment Method
- Monthly Charges
- Total Charges

These inputs are submitted to the prediction API for analysis.

---

## 🎯 Prediction Results

After the customer information is submitted, the application displays three primary outputs.

### 🔴 Churn Prediction

Indicates whether the customer is predicted to:

- **Churn**
- **No Churn**

### 📊 Churn Probability

Displays the estimated probability of churn as a percentage.

For example:

```text
78.73%
```

### ⚠️ Risk Level

The application converts the churn probability into an easy-to-understand risk category:

| Risk Level | Meaning |
|------------|---------|
| 🟢 Low Risk | Lower estimated likelihood of churn |
| 🟠 Medium Risk | Moderate estimated likelihood of churn |
| 🔴 High Risk | Higher estimated likelihood of churn |

The interface dynamically updates the prediction result and visual probability indicator based on the returned prediction.

---

## 🎨 User Interface

The application was designed with a modern, clean visual style rather than a basic HTML form.

The interface includes:

- ✨ AI-powered customer intelligence header
- 🌈 Gradient visual design
- 🏷️ Feature badges
- 🧾 Structured customer information sections
- 🔘 Rounded input fields
- 🔢 Section numbering
- 🚀 Interactive prediction button
- 📊 Dynamic probability ring
- 📋 Prediction result cards
- ⚠️ Risk-level visualization
- ✅ Success indicator
- 🔄 New Prediction button
- 📱 Responsive layout
- 💬 Clear visual feedback

The interface is intentionally kept simple so that users can focus on the prediction results without unnecessary complexity.

---

## 🛠️ Technology Stack

### 🎨 Frontend

- HTML5
- CSS3
- JavaScript

### ⚙️ Backend

- Python
- FastAPI
- Uvicorn

### 🤖 Machine Learning

- Python
- Machine learning prediction pipeline
- Trained customer churn prediction model

### 🔧 Development

- Visual Studio Code
- Git
- GitHub

---

## 📁 Project Structure

```text
Customer-Churn-Prediction/
│
├── app/
│   ├── __init__.py
│   ├── main.py
│   └── predictor.py
│
├── data/
│   └── Dataset and data-related files
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── notebooks/
│   └── Jupyter notebooks and experimentation
│
├── outputs/
│   └── Generated project outputs
│
├── reports/
│   └── Project reports and documentation
│
├── src/
│   └── Supporting source code
│
├── .gitignore
├── README.md
└── requirements.txt
```

---

## 🌐 Backend API

The application uses **FastAPI** as the backend framework.

### 🔮 Prediction Endpoint

```text
POST /predict
```

The frontend sends the customer's information to the prediction endpoint.

The backend processes the request through the machine learning prediction pipeline and returns the prediction information required by the frontend.

The frontend then dynamically updates:

- Prediction
- Churn probability
- Risk level
- Probability visualization

---

## 🚀 Running the Project Locally

### 📋 Prerequisites

Make sure the following are installed:

- Python 3.10 or later
- Visual Studio Code
- Git

---

### 1️⃣ Open the Project

Open the project folder in Visual Studio Code:

```text
Customer-Churn-Prediction
```

---

### 2️⃣ Create a Virtual Environment

From the project root:

```bash
python -m venv .venv
```

---

### 3️⃣ Activate the Virtual Environment

On Windows:

```bash
.venv\Scripts\activate
```

---

### 4️⃣ Install Dependencies

Install the required Python packages:

```bash
pip install -r requirements.txt
```

---

## ⚡ Start the Backend

Open a terminal in the project root.

Make sure the virtual environment is activated.

Run:

```bash
uvicorn app.main:app --reload
```

The FastAPI server should start at:

```text
http://127.0.0.1:8000
```

You can also access the automatically generated API documentation at:

```text
http://127.0.0.1:8000/docs
```

---

## 🖥️ Start the Frontend

Open a **separate terminal**.

Navigate to the frontend directory:

```bash
cd frontend
```

Start the local frontend server:

```bash
python -m http.server 5500
```

The frontend will be available at:

```text
http://127.0.0.1:5500
```

Open the address in a web browser.

---

## 🧪 Using the Application

1. 🌐 Open the frontend in your browser.
2. 👤 Enter the customer's profile information.
3. 📡 Enter the customer's subscribed services.
4. 💳 Enter contract and billing information.
5. 🚀 Click **Predict Customer Churn**.
6. 🔗 The frontend sends the customer information to the FastAPI backend.
7. 🤖 The machine learning pipeline generates the prediction.
8. 📊 The result is displayed in the prediction section.
9. ⚠️ Review the churn probability and risk level.
10. 🔄 Click **New Prediction** to clear the previous result and analyze another customer.

---

## 📊 Example Prediction

A prediction may be presented in the following format:

```text
Prediction
Churn

Churn Probability
78.73%

Risk Level
High Risk
```

The probability visualization is updated dynamically according to the returned prediction.

---

## 🛡️ Error Handling

The application includes frontend handling for unsuccessful prediction requests.

If the prediction API cannot be reached or the request fails, the interface displays an error message instead of presenting an invalid prediction result.

This helps prevent users from interpreting incomplete or failed requests as valid model predictions.

---

## 🧩 Development Notes

The project is organized into separate frontend and backend components.

### 🎨 Frontend

The frontend is responsible for:

- Collecting customer information
- Validating and preparing form data
- Sending prediction requests
- Displaying prediction results
- Updating the probability visualization
- Managing the New Prediction workflow

### ⚙️ Backend

The backend is responsible for:

- Receiving prediction requests
- Processing input data
- Running the machine learning prediction pipeline
- Returning prediction results through the API

This separation keeps the user interface and machine learning service independently manageable.

---

## 🎯 Project Objectives

The project was developed to demonstrate an **end-to-end machine learning application** rather than only a standalone model.

The main objectives are:

- 🤖 Apply machine learning to a real-world business problem.
- 📊 Build a customer churn prediction workflow.
- 🔗 Connect a machine learning model to a web interface.
- ⚡ Develop a REST API using FastAPI.
- 🌐 Integrate a JavaScript frontend with a Python backend.
- 📈 Present machine learning predictions in a business-friendly format.
- 🎨 Build a clean and professional user interface.
- 🔄 Understand the complete workflow from user input to model prediction.

---

## 🔮 Future Improvements

Possible future enhancements include:

- 💡 Customer retention recommendations
- 📊 Feature importance visualization
- 🕒 Prediction history
- 📁 Batch prediction for multiple customers
- 📈 Customer analytics dashboard
- 🩺 Model performance monitoring
- 🔬 Model comparison
- ☁️ Cloud deployment
- 🔐 Authentication and role-based access
- 🗄️ Database integration for storing prediction history

---

## 📸 Screenshots & Demonstration

Screenshots and project demonstration materials can be maintained in the project's documentation/assets folders.

---

## ⚠️ Limitations

The prediction generated by this application is based on the machine learning model and the information supplied by the user.

The result should therefore be treated as a **predictive assessment rather than a guaranteed outcome**.

The current application is intended primarily as a machine learning and software engineering project demonstrating an end-to-end prediction workflow.

---

## 👨‍💻 Author

**Vineel Reddy**

Computer Science Engineering — Data Science

---

## 📄 License

This project is developed for **educational, learning, and portfolio purposes**.