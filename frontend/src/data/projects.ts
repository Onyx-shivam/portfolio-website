

import type { Project } from "../types";

// Shown instantly, and used if the backend is asleep or unreachable.
// Links here also fill in any empty links coming from the backend (matched by slug).
export const fallbackProjects: Project[] = [
  {
    slug: "metabolic-profile-classifier",
    title: "Metabolic Profile Classifier",
    description:
      "Diabetes risk prediction web app. A pre-trained SVM rates 17 health inputs (age, BMI, HbA1c, blood pressure, lifestyle and more) as Low, Moderate or High risk, with a colour-coded result, risk meter and confidence bars. Includes input validation, out-of-range warnings and a JSON API. A learning demo, not a medical device.",
    tags: ["Python", "Flask", "scikit-learn", "SVM", "JavaScript", "Render"],
    github_url: "https://github.com/Onyx-shivam/diabetes_prediction_application",
    demo_url: "https://diabetes-prediction-application-1.onrender.com/",
    image_url: null,
  },
  {
    slug: "cardiocheck-heart-failure-predictor",
    title: "CardioCheck: Heart Failure Risk Predictor",
    description:
      "Estimates the risk of a heart failure death event from 12 clinical inputs such as age, ejection fraction and serum creatinine. A trained K-Nearest Neighbors model returns a prediction with a probability, shown on an animated risk ring in a responsive, colour-coded interface.",
    tags: ["Python", "Flask", "scikit-learn", "KNN", "JavaScript", "Render"],
    github_url: "https://github.com/Onyx-shivam/Heart_failure_predication",
    demo_url: "https://heart-failure-predication.onrender.com/",
    image_url: null,
  },
  {
    slug: "medicost-medical-charges-estimator",
    title: "MediCost: Medical Charges Estimator",
    description:
      "Estimates yearly medical insurance charges from age, sex, BMI, children, smoker status and region using Linear Regression. Shows whether the estimate is below, around or above average, with a breakdown of what drives it. Includes server-side validation, a JSON API and a health endpoint. A rough estimate, not financial advice.",
    tags: ["Python", "Flask", "scikit-learn", "Linear Regression", "Pandas", "Render"],
    github_url: "https://github.com/Onyx-shivam/medical_expence_prediction",
    demo_url: "https://medical-expence-prediction.onrender.com",
    image_url: null,
  },
  {
    slug: "mood-reader-sentiment-analysis",
    title: "Mood Reader: Sentiment Analysis",
    description:
      "Reads any text, such as a review, tweet or message, and predicts whether it sounds positive or negative, with a confidence score for each. Marks uncertain text as Mixed, and the interface changes colour and expression with the result. Built on a TF-IDF vectorizer and a Multinomial Naive Bayes classifier.",
    tags: ["Python", "Flask", "scikit-learn", "TF-IDF", "Naive Bayes", "Render"],
    github_url: "https://github.com/Onyx-shivam/sentiment_analysis_application",
    demo_url: "https://sentiment-analysis-application-bchh.onrender.com",
    image_url: null,
  },
];

export function withLinks(project: Project): Project {
  const fallback = fallbackProjects.find((p) => p.slug === project.slug);
  return {
    ...project,
    github_url: project.github_url || fallback?.github_url || null,
    demo_url: project.demo_url || fallback?.demo_url || null,
  };
}


// First change 

// import type { Project } from "../types";

// // Add your real links here. Leave "" if a link does not exist yet. These override empty links from the API.
// export const projectLinks: Record<string, { github: string; demo: string }> = {
//   "hotel-booking-data-analysis": { github: "", demo: "" },
//   "knn-student-performance": { github: "", demo: "" },
//   "decision-tree-algorithm": { github: "", demo: "" },
//   "adaboost-algorithm": { github: "", demo: "" },
//   "smart-attendance-system": { github: "", demo: "" },
// };

// // Shown instantly, and used if the backend is asleep or unreachable.
// export const fallbackProjects: Project[] = [
//   {
//     slug: "hotel-booking-data-analysis",
//     title: "Hotel Booking Data Analysis",
//     description:
//       "Exploratory data analysis of hotel booking data covering booking trends, cancellations, customer behavior, and revenue-related patterns.",
//     tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
//     github_url: null,
//     demo_url: null,
//     image_url: null,
//   },
//   {
//     slug: "knn-student-performance",
//     title: "KNN Student Performance Prediction",
//     description: "Machine learning model using K-Nearest Neighbors to predict student performance from input features.",
//     tags: ["Python", "Scikit-learn", "Streamlit"],
//     github_url: null,
//     demo_url: null,
//     image_url: null,
//   },
//   {
//     slug: "decision-tree-algorithm",
//     title: "Decision Tree Algorithm",
//     description: "Implementation of Decision Tree classification: model training, prediction, and evaluation.",
//     tags: ["Python", "Scikit-learn"],
//     github_url: null,
//     demo_url: null,
//     image_url: null,
//   },
//   {
//     slug: "adaboost-algorithm",
//     title: "AdaBoost Algorithm",
//     description: "AdaBoost for predictive modeling, exploring ensemble learning and model performance.",
//     tags: ["Python", "Scikit-learn"],
//     github_url: null,
//     demo_url: null,
//     image_url: null,
//   },
//   {
//     slug: "smart-attendance-system",
//     title: "Smart Attendance System",
//     description: "Application designed to simplify student attendance management.",
//     tags: [],
//     github_url: null,
//     demo_url: null,
//     image_url: null,
//   },
// ];

// export function withLinks(project: Project): Project {
//   const links = projectLinks[project.slug];
//   return {
//     ...project,
//     github_url: project.github_url || links?.github || null,
//     demo_url: project.demo_url || links?.demo || null,
//   };
// }
