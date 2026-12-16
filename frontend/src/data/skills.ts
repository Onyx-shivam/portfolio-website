import { BarChart3, Brain, Code, Database, MessageSquareText, Network, Package, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

// Skills you can explain in an interview. No percentage ratings.
// The order is chosen so the three columns on desktop come out evenly balanced.
export const skillGroups: SkillGroup[] = [
  { title: "Programming", icon: Code, skills: ["Python", "SQL"] },
  {
    title: "Machine learning",
    icon: Brain,
    skills: [
      "Linear Regression",
      "Logistic Regression",
      "Decision Tree",
      "Random Forest",
      "K-Nearest Neighbors",
      "Support Vector Machine",
      "AdaBoost",
      "K-Means Clustering",
      "Supervised Learning",
      "Unsupervised Learning",
      "Regression Analysis",
      "Classification Techniques",
      "Overfitting and Underfitting",
      "Hyperparameter Tuning",
      "Balancing Precision",
    ],
  },
  {
    title: "Python libraries",
    icon: Package,
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "SciPy", "Scikit-learn", "TensorFlow (Keras)", "PyTorch"],
  },
  { title: "Databases", icon: Database, skills: ["MySQL"] },
  {
    title: "Deep learning",
    icon: Network,
    skills: [
      "Neural Networks (basics)",
      "Artificial Neural Networks (ANN)",
      "Deep Learning Frameworks",
      "Convolutional Neural Networks (CNN)",
      "Recurrent Neural Networks (RNN)",
      "Generative Adversarial Networks (GAN)",
      "Transfer Learning",
      "Fine-Tuning Models",
    ],
  },
  {
    title: "Data analysis and BI",
    icon: BarChart3,
    skills: ["Exploratory Data Analysis", "Data Visualization", "Advanced Excel (Pivot Tables)", "Power BI", "Tableau"],
  },
  {
    title: "NLP",
    icon: MessageSquareText,
    skills: [
      "Natural Language Processing",
      "Sentiment Analysis",
      "Regular Expressions (Regex)",
      "Transformers and Attention Mechanism",
      "Text Classification (TF-IDF, Naive Bayes)",
    ],
  },
  { title: "Tools", icon: Wrench, skills: ["Jupyter Notebook", "VS Code", "Git", "GitHub", "Streamlit"] },
];




// first change 


// import { BarChart3, Brain, Code, Database, Wrench } from "lucide-react";
// import type { LucideIcon } from "lucide-react";

// export interface SkillGroup {
//   title: string;
//   icon: LucideIcon;
//   skills: string[];
// }

// // Only technologies you can confidently explain in an interview. No percentage ratings.
// export const skillGroups: SkillGroup[] = [
//   { title: "Programming", icon: Code, skills: ["Python", "SQL"] },
//   {
//     title: "Data analysis",
//     icon: BarChart3,
//     skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Exploratory Data Analysis"],
//   },
//   {
//     title: "Machine learning",
//     icon: Brain,
//     skills: [
//       "Linear Regression",
//       "Logistic Regression",
//       "Decision Tree",
//       "Random Forest",
//       "K-Nearest Neighbors",
//       "Support Vector Machine",
//       "AdaBoost",
//       "K-Means Clustering",
//     ],
//   },
//   { title: "Databases", icon: Database, skills: ["MySQL"] },
//   { title: "Tools", icon: Wrench, skills: ["Jupyter Notebook", "VS Code", "Git", "GitHub", "Streamlit"] },
// ];
