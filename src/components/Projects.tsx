"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Brain,
  BarChart3,
  TrendingUp,
  Users,
  Home,
  MessageSquare,
  Utensils,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

type Project = {
  title: string;
  category: string;
  shortDescription: string;
  icon: React.ReactNode;
  technologies: string[];
  github?: string;
  featured?: boolean;
  overview: string;
  built: string[];
  insights?: string[];
  result?: string[];
  skills: string[];
  future?: string[];
};

const projects: Project[] = [
  {
    title: "N100 Financial Intelligence Platform",
    category: "Financial Analytics",
    shortDescription:
      "End-to-end financial intelligence platform for comprehensive NIFTY 100 company analysis.",
    icon: <BarChart3 size={24} />,
    technologies: [
      "Python",
      "SQL",
      "SQLite",
      "Pandas",
      "Plotly",
      "Streamlit",
      "Power BI",
    ],
    github:
      "https://github.com/devraj07-sin/N100-FINANCIAL-INTELLIGENCE-PLATFORM",
    featured: true,
    overview:
      "Built an end-to-end Financial Intelligence Platform for analyzing NIFTY 100 companies using Python, SQL, SQLite, Streamlit and Power BI.",
    built: [
      "Automated ETL pipeline for data extraction, transformation and loading",
      "SQLite database integration with structured financial tables",
      "Financial ratio analysis including ROE, ROCE and EPS",
      "Market capitalization and company financial analysis",
      "Company and peer comparison analytics",
      "Sector-wise analytics and valuation analysis",
      "Interactive Streamlit dashboard with dynamic KPIs and filters",
      "Power BI dashboard for business intelligence and reporting",
      "PDF company, sector and portfolio report generation",
    ],
    insights: [
      "Analyzed revenue, profitability, cash flow and balance-sheet metrics",
      "Compared companies using financial ratios and market metrics",
      "Built sector-level and peer-level financial analysis",
    ],
    result: [
      "Created a complete financial analytics workflow from raw data to dashboards and reports",
      "Automated repeatable financial analysis using Python and SQL",
    ],
    skills: [
      "Data Engineering",
      "ETL",
      "SQL Database Design",
      "Financial Analytics",
      "Business Intelligence",
      "Dashboard Development",
      "Data Visualization",
      "Python Automation",
    ],
    future: [
      "Live stock market API integration",
      "AI-based forecasting",
      "Portfolio optimization",
      "Risk analytics",
      "ML-based investment scoring",
    ],
  },

  {
    title: "Mutual Fund Analytics Capstone",
    category: "Financial Analytics",
    shortDescription:
      "End-to-end mutual fund analytics project covering ETL, database design, performance analysis and Power BI.",
    icon: <TrendingUp size={24} />,
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "SQL",
      "SQLite",
      "SQLAlchemy",
      "Power BI",
      "DAX",
      "Plotly",
    ],
    github: "https://github.com/devraj07-sin/MutualFundsCapstone",
    featured: true,
    overview:
      "Built an end-to-end mutual fund analytics solution covering data ingestion, cleaning, database creation, performance analytics and interactive Power BI reporting.",
    built: [
      "Loaded and validated multiple mutual fund datasets",
      "Cleaned NAV history, investor transactions and scheme performance data",
      "Created SQLite database using SQLAlchemy",
      "Designed database schema, SQL queries and data dictionary",
      "Performed exploratory data analysis with 15+ visualizations",
      "Analyzed NAV trends, AUM growth, SIP trends and investor behavior",
      "Evaluated 40 Indian mutual fund schemes",
      "Calculated CAGR, Sharpe Ratio, Sortino Ratio and Maximum Drawdown",
      "Calculated Alpha and Beta against NIFTY 100",
      "Built a 0–100 fund scorecard using return and risk metrics",
      "Created benchmark comparison and tracking-error analysis",
      "Built Power BI dashboard with multiple analytical pages",
    ],
    insights: [
      "Compared mutual fund performance against market benchmarks",
      "Ranked schemes using return, risk and expense-related metrics",
      "Analyzed investor behavior across demographic and geographic dimensions",
    ],
    result: [
      "Evaluated 40 mutual fund schemes using multiple performance and risk metrics",
      "Created reusable performance analytics and Power BI dashboards",
    ],
    skills: [
      "ETL",
      "Data Cleaning",
      "Financial Analytics",
      "Risk Analysis",
      "SQL",
      "Database Design",
      "Power BI",
      "DAX",
      "Data Visualization",
    ],
  },

  {
    title: "Fake News Detection",
    category: "NLP & Machine Learning",
    shortDescription:
      "NLP-based machine learning system for classifying news articles as REAL or FAKE.",
    icon: <ShieldCheck size={24} />,
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "NLTK",
      "Scikit-learn",
      "TF-IDF",
    ],
    github: "https://github.com/devraj07-sin/Fake_news-detection",
    overview:
      "Built a text classification system that detects whether a news article is REAL or FAKE using Natural Language Processing and machine learning.",
    built: [
      "Loaded and processed news article text data",
      "Performed text cleaning and normalization",
      "Applied tokenization and stopword removal",
      "Converted text into numerical features using TF-IDF",
      "Trained a Logistic Regression classification model",
      "Evaluated predictions using accuracy and classification report",
      "Added custom text prediction functionality",
    ],
    result: [
      "Successfully classified news articles into REAL and FAKE categories",
      "Created a complete NLP classification workflow from preprocessing to prediction",
    ],
    skills: [
      "Natural Language Processing",
      "Text Classification",
      "TF-IDF",
      "Machine Learning",
      "Feature Engineering",
      "Model Evaluation",
    ],
    future: [
      "Larger datasets",
      "BERT-based classification",
      "Streamlit deployment",
      "Improved model performance",
    ],
  },

  {
    title: "Sentiment Analysis",
    category: "NLP & Machine Learning",
    shortDescription:
      "NLP machine learning project for classifying reviews as Positive, Negative or Neutral.",
    icon: <MessageSquare size={24} />,
    technologies: [
      "Python",
      "Pandas",
      "NLTK",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
    ],
    overview:
      "Built an NLP-based sentiment classification system to understand customer opinions from textual reviews.",
    built: [
      "Loaded and processed review text data",
      "Cleaned text using lowercasing and special-character removal",
      "Applied tokenization and stopword removal",
      "Converted reviews into numerical features using TF-IDF",
      "Trained a Multinomial Naive Bayes model",
      "Evaluated the model using accuracy and classification report",
    ],
    insights: [
      "Classified customer reviews into Positive, Negative and Neutral sentiment",
      "Created a complete text-processing and machine-learning pipeline",
    ],
    result: [
      "Successfully classified reviews across three sentiment categories",
    ],
    skills: [
      "Natural Language Processing",
      "Text Preprocessing",
      "TF-IDF",
      "Classification",
      "Machine Learning",
      "Model Evaluation",
    ],
    future: [
      "Larger datasets",
      "LSTM/BERT models",
      "Streamlit deployment",
      "Real-time sentiment prediction",
    ],
  },

  {
    title: "Time Series Sales Forecasting",
    category: "Time Series",
    shortDescription:
      "Sales forecasting project using ARIMA to predict future sales trends.",
    icon: <TrendingUp size={24} />,
    technologies: [
      "Python",
      "Pandas",
      "Matplotlib",
      "Statsmodels",
      "Scikit-learn",
      "ARIMA",
    ],
    github: "https://github.com/devraj07-sin/sales_Forecasting",
    overview:
      "Built a time-series forecasting model to predict future sales from historical sales data using ARIMA.",
    built: [
      "Loaded and prepared historical sales data",
      "Converted dates into DateTime format",
      "Created a date-based time-series index",
      "Visualized historical sales trends",
      "Created training and testing datasets",
      "Trained an ARIMA forecasting model",
      "Generated future sales predictions",
      "Evaluated forecasts using Mean Absolute Error (MAE)",
    ],
    result: [
      "Successfully predicted future sales trends",
      "Evaluated forecasting performance using MAE",
    ],
    skills: [
      "Time Series Analysis",
      "Forecasting",
      "ARIMA",
      "Data Visualization",
      "Model Evaluation",
      "Python",
    ],
    future: [
      "Larger real-world datasets",
      "Prophet and LSTM models",
      "Streamlit deployment",
      "Seasonal analysis",
    ],
  },

  {
    title: "Customer Segmentation",
    category: "Unsupervised Machine Learning",
    shortDescription:
      "K-Means clustering project for segmenting customers based on income and spending behavior.",
    icon: <Users size={24} />,
    technologies: [
      "Python",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
      "K-Means",
    ],
    github:
      "https://github.com/devraj07-sin/Customer_segmentation-clustering-",
    overview:
      "Built a customer segmentation model using K-Means clustering to identify groups based on annual income and spending score.",
    built: [
      "Explored and analyzed customer data",
      "Selected relevant features for segmentation",
      "Visualized customer purchasing behavior",
      "Used the Elbow Method to determine the number of clusters",
      "Applied K-Means clustering",
      "Visualized the resulting customer segments",
    ],
    insights: [
      "Identified four customer segments",
      "Low Spending customers may require engagement strategies",
      "High Spending customers can be targeted for marketing campaigns",
      "Premium customers represent high-value segments",
    ],
    result: [
      "Created four meaningful customer segments based on purchasing behavior",
    ],
    skills: [
      "Unsupervised Learning",
      "K-Means Clustering",
      "Customer Analytics",
      "Exploratory Data Analysis",
      "Data Visualization",
    ],
    future: [
      "Larger customer datasets",
      "DBSCAN clustering",
      "Streamlit dashboard",
      "Power BI visualization",
    ],
  },

  {
    title: "Customer Churn Prediction",
    category: "Classification",
    shortDescription:
      "Machine learning model for predicting customer churn using telecom customer data.",
    icon: <Brain size={24} />,
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
    ],
    github:
      "https://github.com/devraj07-sin/-Customer-Churn-Prediction",
    overview:
      "Built a machine learning classification model to predict whether telecom customers are likely to churn.",
    built: [
      "Processed the Telco Customer Churn dataset",
      "Handled missing values and converted TotalCharges to numeric",
      "Removed the customer ID field",
      "Applied one-hot encoding to categorical variables",
      "Split data into training and testing sets",
      "Trained a Logistic Regression model",
      "Evaluated predictions using classification metrics",
      "Analyzed the confusion matrix and class imbalance",
    ],
    insights: [
      "Achieved approximately 80% accuracy",
      "Model performed better at identifying non-churn customers",
      "Churn recall was lower due to class imbalance",
    ],
    result: [
      "Built a complete customer churn prediction pipeline",
      "Evaluated the model using accuracy, precision, recall and F1-score",
    ],
    skills: [
      "Classification",
      "Feature Engineering",
      "Data Preprocessing",
      "Logistic Regression",
      "Model Evaluation",
      "Business Analytics",
    ],
    future: [
      "Random Forest and XGBoost",
      "SMOTE for class imbalance",
      "Hyperparameter tuning",
    ],
  },

  {
    title: "Housing Price Prediction",
    category: "Regression",
    shortDescription:
      "Machine learning regression project for predicting house prices using the California Housing dataset.",
    icon: <Home size={24} />,
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Linear Regression",
      "Random Forest",
    ],
    github:
      "https://github.com/devraj07-sin/housing-price-prediction",
    overview:
      "Built a machine learning regression system to predict housing prices using the California Housing dataset.",
    built: [
      "Loaded and explored the California Housing dataset",
      "Performed data cleaning",
      "Applied feature engineering",
      "Trained Linear Regression model",
      "Trained Random Forest model",
      "Evaluated model performance using regression metrics",
    ],
    result: [
      "RMSE: 0.6873",
      "R² Score: 0.6395",
      "Compared multiple regression approaches for housing price prediction",
    ],
    skills: [
      "Regression",
      "Feature Engineering",
      "Machine Learning",
      "Model Evaluation",
      "Python",
      "Data Analysis",
    ],
  },

  {
    title: "Zomato Rating Prediction",
    category: "Machine Learning",
    shortDescription:
      "Machine learning project for predicting restaurant ratings using regression models.",
    icon: <Utensils size={24} />,
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Matplotlib",
      "Linear Regression",
      "Random Forest",
    ],
    github:
      "https://github.com/devraj07-sin/zomato-rating-prediction",
    overview:
      "Built a machine learning model to predict restaurant ratings using restaurant-related features.",
    built: [
      "Prepared and analyzed restaurant data",
      "Built a Linear Regression model",
      "Built a Random Forest Regressor",
      "Compared the performance of both regression models",
      "Analyzed features influencing restaurant ratings",
    ],
    insights: [
      "Votes had the highest impact on ratings",
      "Online delivery had a slight positive influence",
      "Cost had a moderate influence on ratings",
    ],
    result: ["Random Forest performed better than Linear Regression"],
    skills: [
      "Machine Learning",
      "Regression",
      "Feature Analysis",
      "Data Analysis",
      "Model Comparison",
    ],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-transparent px-6 py-24 text-[var(--foreground)] transition-colors duration-300 sm:px-10 lg:px-16"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            My Work
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[var(--muted)]">
            A collection of data analytics, machine learning, financial
            intelligence and NLP projects built with Python, SQL, Power BI and
            modern data tools.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
              }}
              whileHover={{ y: -6 }}
              className="
                group relative flex h-full flex-col overflow-hidden
                rounded-2xl
                border border-[var(--border)]
                bg-[var(--surface)]
                p-6
                shadow-xl shadow-black/10
                backdrop-blur-md
                transition-all duration-300
                hover:border-cyan-400/40
                hover:bg-cyan-400/[0.02]
              "
            >
              {/* Top Accent */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute right-5 top-5 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                  Featured
                </div>
              )}

              {/* Icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400 transition-all duration-300 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/15">
                {project.icon}
              </div>

              {/* Category */}
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
                {project.category}
              </p>

              {/* Title */}
              <h3 className="text-xl font-bold leading-tight text-[var(--foreground)]">
                {project.title}
              </h3>

              {/* Description */}
              <p className="mt-4 flex-1 text-sm leading-6 text-[var(--muted)]">
                {project.shortDescription}
              </p>

              {/* Tech Stack */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="
                      rounded-md
                      border border-[var(--border)]
                      bg-[var(--background)]/50
                      px-2.5 py-1
                      text-[11px]
                      text-[var(--muted)]
                    "
                  >
                    {tech}
                  </span>
                ))}

                {project.technologies.length > 5 && (
                  <span
                    className="
                      rounded-md
                      border border-[var(--border)]
                      bg-[var(--surface)]
                      px-2.5 py-1
                      text-[11px]
                      text-[var(--muted)]
                    "
                  >
                    +{project.technologies.length - 5}
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="mt-7 flex items-center gap-3 border-t border-[var(--border)] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="
                    group/btn flex flex-1 items-center justify-center gap-2
                    rounded-lg
                    border border-cyan-400/30
                    bg-cyan-400/10
                    px-4 py-2.5
                    text-sm font-semibold text-cyan-400
                    transition-all
                    hover:border-cyan-400/60
                    hover:bg-cyan-400/15
                  "
                >
                  Read README

                  <ChevronRight
                    size={16}
                    className="transition-transform group-hover/btn:translate-x-1"
                  />
                </button>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="
                      flex h-10 w-10 items-center justify-center
                      rounded-lg
                      border border-[var(--border)]
                      bg-[var(--surface)]
                      text-[var(--muted)]
                      transition-all
                      hover:border-cyan-400/40
                      hover:text-cyan-400
                    "
                  >
                    <FaGithub size={18} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* README Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative max-h-[90vh] w-full max-w-3xl
                overflow-hidden rounded-2xl
                border border-[var(--border)]
                bg-[var(--background)]
                text-[var(--foreground)]
                shadow-2xl shadow-cyan-500/10
                transition-colors duration-300
              "
            >
              {/* Modal Header */}
              <div
                className="
                  sticky top-0 z-10
                  flex items-start justify-between
                  border-b border-[var(--border)]
                  bg-[var(--background)]/95
                  px-6 py-5
                  backdrop-blur
                "
              >
                <div className="pr-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                    {selectedProject.category}
                  </p>

                  <h3 className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="
                    flex h-10 w-10 shrink-0 items-center justify-center
                    rounded-lg
                    border border-[var(--border)]
                    bg-[var(--surface)]
                    text-[var(--muted)]
                    transition
                    hover:border-cyan-400/40
                    hover:text-cyan-400
                  "
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="max-h-[calc(90vh-90px)] overflow-y-auto px-6 py-7 sm:px-8">
                {/* Overview */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                    Overview
                  </h4>

                  <p className="leading-7 text-[var(--muted)]">
                    {selectedProject.overview}
                  </p>
                </div>

                {/* Built */}
                <div className="mt-8">
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                    What I Built
                  </h4>

                  <ul className="space-y-3">
                    {selectedProject.built.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-6 text-[var(--muted)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Insights */}
                {selectedProject.insights &&
                  selectedProject.insights.length > 0 && (
                    <div className="mt-8">
                      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                        Key Insights
                      </h4>

                      <ul className="space-y-3">
                        {selectedProject.insights.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm leading-6 text-[var(--muted)]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Result */}
                {selectedProject.result &&
                  selectedProject.result.length > 0 && (
                    <div className="mt-8">
                      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                        Result
                      </h4>

                      <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/5 p-5">
                        <ul className="space-y-3">
                          {selectedProject.result.map((item) => (
                            <li
                              key={item}
                              className="flex gap-3 text-sm leading-6 text-[var(--muted)]"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                {/* Tech Stack */}
                <div className="mt-8">
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                    Tech Stack
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="
                          rounded-lg
                          border border-[var(--border)]
                          bg-[var(--surface)]
                          px-3 py-2
                          text-xs
                          text-[var(--muted)]
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-8">
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                    Skills Demonstrated
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.skills.map((skill) => (
                      <span
                        key={skill}
                        className="
                          rounded-lg
                          border border-cyan-400/15
                          bg-cyan-400/5
                          px-3 py-2
                          text-xs
                          text-cyan-400
                        "
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Future Improvements */}
                {selectedProject.future &&
                  selectedProject.future.length > 0 && (
                    <div className="mt-8">
                      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                        Future Improvements
                      </h4>

                      <ul className="space-y-3">
                        {selectedProject.future.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm leading-6 text-[var(--muted-dark)]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted-dark)]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Modal Actions */}
                {selectedProject.github && (
                  <div className="mt-9 border-t border-[var(--border)] pt-6">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex items-center gap-2
                        rounded-lg
                        bg-cyan-400
                        px-5 py-3
                        text-sm font-bold
                        text-black
                        transition
                        hover:bg-cyan-300
                      "
                    >
                      <FaGithub size={17} />
                      View GitHub Repository
                      <ExternalLink size={15} />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
