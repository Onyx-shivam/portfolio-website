from sqlalchemy.orm import Session

from .models import Project

# Real project info only. Keep slugs identical to frontend/src/data/projects.ts.
PROJECTS = [
    {
        "slug": "metabolic-profile-classifier",
        "title": "Metabolic Profile Classifier",
        "description": "Diabetes risk prediction web app. A pre-trained SVM rates 17 health inputs (age, BMI, HbA1c, blood pressure, lifestyle and more) as Low, Moderate or High risk, with a colour-coded result, risk meter and confidence bars. Includes input validation, out-of-range warnings and a JSON API. A learning demo, not a medical device.",
        "tags": ["Python", "Flask", "scikit-learn", "SVM", "JavaScript", "Render"],
        "github_url": "https://github.com/Onyx-shivam/diabetes_prediction_application",
        "demo_url": "https://diabetes-prediction-application-1.onrender.com/",
    },
    {
        "slug": "cardiocheck-heart-failure-predictor",
        "title": "CardioCheck: Heart Failure Risk Predictor",
        "description": "Estimates the risk of a heart failure death event from 12 clinical inputs such as age, ejection fraction and serum creatinine. A trained K-Nearest Neighbors model returns a prediction with a probability, shown on an animated risk ring in a responsive, colour-coded interface.",
        "tags": ["Python", "Flask", "scikit-learn", "KNN", "JavaScript", "Render"],
        "github_url": "https://github.com/Onyx-shivam/Heart_failure_predication",
        "demo_url": "https://heart-failure-predication.onrender.com/",
    },
    {
        "slug": "medicost-medical-charges-estimator",
        "title": "MediCost: Medical Charges Estimator",
        "description": "Estimates yearly medical insurance charges from age, sex, BMI, children, smoker status and region using Linear Regression. Shows whether the estimate is below, around or above average, with a breakdown of what drives it. Includes server-side validation, a JSON API and a health endpoint. A rough estimate, not financial advice.",
        "tags": ["Python", "Flask", "scikit-learn", "Linear Regression", "Pandas", "Render"],
        "github_url": "https://github.com/Onyx-shivam/medical_expence_prediction",
        "demo_url": "https://medical-expence-prediction.onrender.com",
    },
    {
        "slug": "mood-reader-sentiment-analysis",
        "title": "Mood Reader: Sentiment Analysis",
        "description": "Reads any text, such as a review, tweet or message, and predicts whether it sounds positive or negative, with a confidence score for each. Marks uncertain text as Mixed, and the interface changes colour and expression with the result. Built on a TF-IDF vectorizer and a Multinomial Naive Bayes classifier.",
        "tags": ["Python", "Flask", "scikit-learn", "TF-IDF", "Naive Bayes", "Render"],
        "github_url": "https://github.com/Onyx-shivam/sentiment_analysis_application",
        "demo_url": "https://sentiment-analysis-application-bchh.onrender.com",
    },
]


def seed_projects(db: Session) -> None:
    if db.query(Project).count() > 0:
        return
    for order, data in enumerate(PROJECTS):
        db.add(Project(sort_order=order, **data))
    db.commit()


# first change 

# from sqlalchemy.orm import Session

# from .models import Project

# # Real project info only. Missing links stay None until you add them.
# PROJECTS = [
#     {
#         "slug": "hotel-booking-data-analysis",
#         "title": "Hotel Booking Data Analysis",
#         "description": "Exploratory data analysis of hotel booking data covering booking trends, cancellations, customer behavior, and revenue-related patterns.",
#         "tags": ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
#     },
#     {
#         "slug": "knn-student-performance",
#         "title": "KNN Student Performance Prediction",
#         "description": "Machine learning model using K-Nearest Neighbors to predict student performance from input features.",
#         "tags": ["Python", "Scikit-learn", "Streamlit"],
#     },
#     {
#         "slug": "decision-tree-algorithm",
#         "title": "Decision Tree Algorithm",
#         "description": "Implementation of Decision Tree classification: model training, prediction, and evaluation.",
#         "tags": ["Python", "Scikit-learn"],
#     },
#     {
#         "slug": "adaboost-algorithm",
#         "title": "AdaBoost Algorithm",
#         "description": "AdaBoost for predictive modeling, exploring ensemble learning and model performance.",
#         "tags": ["Python", "Scikit-learn"],
#     },
#     {
#         "slug": "smart-attendance-system",
#         "title": "Smart Attendance System",
#         "description": "Application designed to simplify student attendance management. Feature details to be added.",
#         "tags": [],
#     },
# ]


# def seed_projects(db: Session) -> None:
#     if db.query(Project).count() > 0:
#         return
#     for order, data in enumerate(PROJECTS):
#         db.add(Project(sort_order=order, **data))
#     db.commit()
