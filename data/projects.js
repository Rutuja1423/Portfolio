// Verified 24-Project Public GitHub Portfolio Catalog for Rutuja Shinde (github.com/Rutuja1423)
// Every project record is grounded strictly in repository READMEs, source code, outputs, and visual assets.

window.PORTFOLIO_PROJECTS = [
  {
    slug: "loan-default-prediction",
    repoName: "Loan-Default-Prediction",
    title: "Loan Default Prediction & Credit Risk Analytics",
    featuredOrder: 1,
    updatedAt: "2026-11-18",
    primaryCategory: "Machine Learning",
    categories: ["Machine Learning", "Data Analytics", "SQL", "Business Analytics", "Power BI"],
    dataBadge: "Public Lending Dataset",
    summary: "Production-grade credit risk pipeline analyzing 255,347 loan records with calibrated ML, SQLite analytics, SHAP explainability, and business-cost threshold optimization.",
    thumbnail: "assets/projects/Loan-Default-Prediction/images_10_risk_scorecard.png",
    thumbnailAlt: "Credit Risk Scorecard showing borrower volume vs actual default rate across Low, Medium, and High risk tiers",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Includes a local Streamlit web app (`app/streamlit_app.py`) and Power BI exports; no hosted live URL is deployed.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/Loan-Default-Prediction",
    tools: ["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "LightGBM", "SHAP", "SQLite", "SQL", "Streamlit", "Power BI", "Pytest"],
    overview: "An end-to-end credit risk analytics and machine learning pipeline covering data validation, domain feature engineering, model-specific scikit-learn Pipelines, 5-fold stratified cross-validation, Isotonic probability calibration, expected financial loss threshold tuning, SHAP explainability, SQLite normalized querying, and a Streamlit decision UI.",
    problemStatement: [
      "Banks and financial institutions face substantial credit losses when borrowers default on loans, while overly strict underwriting rejects creditworthy applicants and shrinks interest revenue.",
      "With an 88.4% non-default to 11.6% default class imbalance across 255,347 borrower applications (average requested loan $127,578), naive classification accuracy is misleading and requires calibrated risk probabilities aligned to asymmetric FN vs FP financial costs."
    ],
    objectives: {
      goals: [
        "Build a leak-free, modular credit risk pipeline with automated validation and domain financial ratios.",
        "Compare Logistic Regression, LightGBM, XGBoost, Random Forest, and Decision Tree models using 5-fold Stratified CV.",
        "Calibrate predicted default probabilities with Isotonic Regression (`CalibratedClassifierCV`) and optimize decision thresholds by minimizing expected portfolio loss.",
        "Deliver borrower-level adverse action reason codes via SHAP, normalized SQLite queries, Power BI datasets, and an interactive Streamlit interface."
      ],
      expectedOutput: "Calibrated risk scorecard, ROC/PR/calibration curves, SHAP explanations, batch/single CLI (`predict.py`), and Streamlit underwriting app.",
      intendedUsers: "Credit risk analysts, underwriting teams, and risk governance stakeholders."
    },
    dataset: {
      source: "Loan Default Prediction Dataset (benchmark lending dataset)",
      recordsAndFeatures: "255,347 borrower records and 18 raw features (88.4% Non-Default / 225,694; 11.6% Default / 29,653)",
      structure: "Numeric & demographic features (`Age`, `Income`, `LoanAmount`, `CreditScore`, `MonthsEmployed`, `NumCreditLines`, `InterestRate`, `LoanTerm`, `DTIRatio`) and categorical attributes (`Education`, `EmploymentType`, `MaritalStatus`, `HasMortgage`, `HasDependents`, `LoanPurpose`, `HasCoSigner`), target `Default` (0/1).",
      collectionPeriod: "Not specified in the repository documentation",
      authenticity: "Public benchmark lending dataset"
    },
    dataCleaning: [
      "Flagged invalid ages outside [18, 100] as `NaN` and imputed with median values rather than clipping to avoid fabricating demographic entries.",
      "Dropped invalid rows with negative income or zero/negative loan amounts.",
      "Enforced defensive column schema checks so missing required inputs fail early with clear errors."
    ],
    eda: [
      "Analyzed target imbalance (88.4% Non-Default vs 11.6% Default) and default rate patterns across demographics, financial ratios, and categorical groups.",
      "Evaluated correlation structures across credit score, DTI ratio, interest rate, income, and employment duration.",
      "Segmented portfolio volume versus realized default rates across Low (<30%), Medium (30–60%), and High (>60%) risk scorecards."
    ],
    methodology: [
      "Isolated model-specific `Pipeline` preprocessing: `StandardScaler` + `drop_first=True` encoding for Logistic Regression vs unscaled features and full categorical indicators (`drop_first=False`) for tree models.",
      "Handled 7.61:1 imbalance using `class_weight='balanced'` / `scale_pos_weight`, `RandomizedSearchCV`, and 5-fold Stratified Cross-Validation.",
      "Applied `CalibratedClassifierCV` (Isotonic) and swept thresholds (0.01–0.99) to minimize Expected Loss = `(FN × $10,000) + (FP × $500)` under a 20:1 cost ratio, plus PSI drift monitoring and 17 Pytest unit/leakage tests."
    ],
    results: {
      summary: "Calibrated Logistic Regression was selected as the Champion Model for its lowest Brier Score (0.0904), best validation/test calibration (ECE 0.0024), and regulatory transparency.",
      metricsTable: [
        { label: "Logistic Regression (Calibrated)", col1: "0.7552 ± 0.0019 CV", col2: "0.7577 Val / 0.7614 Test ROC-AUC", col3: "0.3342 Test PR-AUC | Brier 0.0904" },
        { label: "LightGBM Classifier", col1: "0.7510 ± 0.0017 CV", col2: "0.7554 Val ROC-AUC", col3: "0.3281 Val PR-AUC | Brier 0.1968" },
        { label: "XGBoost Classifier", col1: "0.7495 ± 0.0017 CV", col2: "0.7534 Val ROC-AUC", col3: "0.3245 Val PR-AUC | Brier 0.1971" },
        { label: "Random Forest (100 Trees)", col1: "0.7428 ± 0.0009 CV", col2: "0.7446 Val ROC-AUC", col3: "0.3106 Val PR-AUC | Brier 0.1826" },
        { label: "Decision Tree (Baseline)", col1: "0.7185 ± 0.0023 CV", col2: "0.7224 Val ROC-AUC", col3: "0.2662 Val PR-AUC | Brier 0.2109" }
      ],
      interpretation: "Distinguishes model discrimination (Test ROC-AUC 0.7614, +0.1414 over heuristic rules) from threshold policy economics: at cost-optimized threshold T* = 0.05 (20:1 FN:FP), the system captures 91.2% of defaults while approving 88.39% of safe applications in simulation."
    },
    businessInsights: [
      "Demonstrated result: Replacing fixed 0.50 thresholds with cost-sensitive thresholds directly aligns underwriting decisions to asymmetric default vs interest-margin economics.",
      "Possible application: Banks can route borderline applicants (Manual Review tier) to secondary verification and surface SHAP adverse-action codes for compliance."
    ],
    visuals: [
      { src: "assets/projects/Loan-Default-Prediction/images_10_risk_scorecard.png", caption: "Credit Risk Scorecard: Applicant Volume vs Default Rate" },
      { src: "assets/projects/Loan-Default-Prediction/images_07_roc_curve.png", caption: "ROC Curve — Calibrated Logistic Regression (AUC = 0.7614)" },
      { src: "assets/projects/Loan-Default-Prediction/images_07b_pr_curve.png", caption: "Precision-Recall Curve" },
      { src: "assets/projects/Loan-Default-Prediction/images_07c_calibration_curve.png", caption: "Probability Calibration Curve (ECE = 0.0024)" },
      { src: "assets/projects/Loan-Default-Prediction/images_07d_ks_chart.png", caption: "Kolmogorov-Smirnov (KS) Separation Chart" },
      { src: "assets/projects/Loan-Default-Prediction/images_09_shap_summary.png", caption: "SHAP Feature Impact Summary" },
      { src: "assets/projects/Loan-Default-Prediction/images_09b_shap_bar.png", caption: "SHAP Global Feature Importance" },
      { src: "assets/projects/Loan-Default-Prediction/images_09c_shap_waterfall.png", caption: "SHAP Waterfall — Individual Borrower Explanation" },
      { src: "assets/projects/Loan-Default-Prediction/images_11_threshold_sensitivity.png", caption: "Threshold Sensitivity Across FN:FP Cost Scenarios" },
      { src: "assets/projects/Loan-Default-Prediction/images_06_confusion_matrix.png", caption: "Confusion Matrix" },
      { src: "assets/projects/Loan-Default-Prediction/images_05_correlation_heatmap.png", caption: "Feature Correlation Heatmap" },
      { src: "assets/projects/Loan-Default-Prediction/images_08_feature_importance.png", caption: "Model Feature Importance" },
      { src: "assets/projects/Loan-Default-Prediction/images_01_target_distribution.png", caption: "Target Default Class Distribution" },
      { src: "assets/projects/Loan-Default-Prediction/images_02_demographics_default.png", caption: "Default Rates Across Demographics" },
      { src: "assets/projects/Loan-Default-Prediction/images_03_financial_metrics.png", caption: "Financial Metrics Distribution" },
      { src: "assets/projects/Loan-Default-Prediction/images_04_categorical_defaults.png", caption: "Default Breakdown by Categorical Attributes" }
    ],
    challenges: [
      "Severe 88.4% : 11.6% class imbalance causes default 0.50 cutoffs to miss most defaults.",
      "Loss-savings estimates ($2.34M) depend on assumed $10,000 FN vs $500 FP unit costs; real lending deployments require portfolio-specific LGD/EAD calibration and ongoing PSI drift monitoring."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/Loan-Default-Prediction", type: "github" },
      { label: "Streamlit App Source", url: "https://github.com/Rutuja1423/Loan-Default-Prediction/blob/main/app/streamlit_app.py", type: "doc" },
      { label: "SQL Queries", url: "https://github.com/Rutuja1423/Loan-Default-Prediction/blob/main/sql/queries.sql", type: "doc" }
    ]
  },
  {
    slug: "silver-commodity-forecasting-agent",
    repoName: "silver-commodity-forecasting-agent",
    title: "Silver Commodity Price Forecasting Agent",
    featuredOrder: 2,
    updatedAt: "2026-10-18",
    primaryCategory: "Forecasting",
    categories: ["Forecasting", "Machine Learning", "Deep Learning", "Business Analytics", "Power BI"],
    dataBadge: "25-Year Market & Macro Datasets",
    summary: "Multi-horizon COMEX silver forecasting & backtesting framework combining ARIMA, Prophet, Bi-LSTM with Attention, XGBoost + SHAP, VaR risk analytics, and Power BI exports.",
    thumbnail: "assets/projects/silver-commodity-forecasting-agent/outputs_plots_ensemble_comparison.png",
    thumbnailAlt: "Silver Commodity Forecasting Ensemble vs Individual Models Comparison Plot",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Includes local HTML interactive dashboard (`dashboard/index.html`) and Trading Arena (`arena/trading_arena.html`) inside the repository; not deployed to a public web host.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/silver-commodity-forecasting-agent",
    tools: ["Python", "Pandas", "NumPy", "Statsmodels", "Prophet", "TensorFlow / Keras", "XGBoost", "Scikit-learn", "SHAP", "Plotly", "Power BI", "DAX"],
    overview: "Developed during Zetheta Algorithms project work experience, this end-to-end quantitative system ingests 25+ years of daily silver OHLCV, futures term structure, macroeconomic indicators, sentiment, and supply-demand data to forecast 1-day, 5-day, and 21-day horizons, evaluate risk (VaR/CVaR), and backtest trading strategies.",
    problemStatement: [
      "Precious metal commodity markets exhibit regime shifts, macro sensitivity (DXY, Fed rates, CPI, VIX), and seasonal demand cycles that single univariate models struggle to capture consistently.",
      "Traders and analysts need multi-horizon price forecasts paired with risk quantification (drawdown, VaR, CVaR) and realistic transaction-cost backtesting."
    ],
    objectives: {
      goals: [
        "Fuse 5 multi-frequency market datasets into a 163-feature modeling pipeline.",
        "Benchmark ARIMA/SARIMA, Facebook Prophet, Bidirectional LSTM with Attention, XGBoost, and Stacking/Inverse-Error Ensembles across 1d, 5d, and 21d horizons.",
        "Quantify portfolio tail risk (Historical/Parametric/MC VaR, CVaR) and backtest Trend Following, Mean Reversion, and Composite Multi-Signal strategies against Buy & Hold."
      ],
      expectedOutput: "Forecast metrics, SHAP feature attributions, risk analytics, Power BI star-schema CSVs + 30+ DAX measures, interactive HTML dashboard, and Trading Arena.",
      intendedUsers: "Commodity analysts, quantitative researchers, and treasury/hedging teams (Zetheta project work)."
    },
    dataset: {
      source: "5 repository CSVs (`silver_daily_ohlcv_2000_2025.csv`, `silver_futures_contracts.csv`, `silver_macroeconomic_monthly.csv`, `silver_sentiment_weekly.csv`, `silver_supply_demand_annual.csv`)",
      recordsAndFeatures: "6,783 merged daily rows (5,740 train rows) and 163 engineered features; 27,390 futures rows; 312 macro rows; 1,043 sentiment rows; 26 annual supply/demand rows",
      structure: "OHLCV prices, VWAP, futures spot/basis/open interest, CPI/Fed Rate/DXY/Gold/VIX/M2, CFTC positioning/ETF flows, and mine/industrial/solar/EV demand.",
      collectionPeriod: "2000–2025",
      authenticity: "Historical market & synthetic crisis scenario replay data (`Trading Arena` includes 6 crisis scenarios)"
    },
    dataCleaning: [
      "Aligned daily, weekly, monthly, and annual frequencies into `silver_merged_full.csv` (6,783 rows, ~4.10% overall missing rate prior to pipeline handling).",
      "Created chronological train/val/test splits (`silver_train.csv`, `silver_val.csv`, `silver_test.csv`) to prevent lookahead leakage."
    ],
    eda: [
      "Mapped correlation matrix across macro drivers (Gold, DXY, VIX, rates) and silver returns.",
      "Identified volatility regimes (50.1% normal, 24.9% low, 23.9% high, 1.1% crisis) and the historical max drawdown of -75.73% (Apr 2011 – Mar 2020)."
    ],
    methodology: [
      "Trained ARIMA/SARIMA, Prophet (with COMEX, FOMC, and Diwali seasonalities), Bidirectional LSTM with Attention + MC Dropout, and XGBoost (regressor + direction classifier with SHAP).",
      "Combined predictions via Stacking (Ridge meta-learner), Inverse-Error weighting, Average, and Dynamic Regime selection.",
      "Built an event-driven backtester ($100,000 initial capital, 2023–2025 out-of-sample, 653 trading days) and VaR/CVaR engine."
    ],
    results: {
      summary: "Stacking Ensemble achieved the lowest price error (MAE $0.2733/oz, RMSE $0.3963/oz, MAPE 0.86%, 80.37% direction accuracy), while XGBoost led direction accuracy at 81.13%. In 2023–2025 backtesting, Buy & Hold returned 64.43% vs 2.39% for Trend Following (highlighting conservative signal activity during a bull run).",
      metricsTable: [
        { label: "Stacking Ensemble (Ridge)", col1: "MAE 0.2733 | RMSE 0.3963", col2: "MAPE 0.86%", col3: "Direction Acc 80.37%" },
        { label: "XGBoost", col1: "MAE 0.3431 | RMSE 0.4521", col2: "MAPE 1.10%", col3: "Direction Acc 81.13%" },
        { label: "Inverse-Error Ensemble", col1: "MAE 0.3526 | RMSE 0.4358", col2: "MAPE 1.15%", col3: "Direction Acc 73.61%" },
        { label: "ARIMA", col1: "MAE 0.4136 | RMSE 0.5208", col2: "MAPE 1.37%", col3: "Direction Acc 50.00%" },
        { label: "Prophet", col1: "MAE 2.4180 | RMSE 2.9345", col2: "MAPE 7.70%", col3: "Direction Acc 49.23%" },
        { label: "LSTM", col1: "MAE 5.9245 | RMSE 6.0854", col2: "MAPE 19.39%", col3: "Direction Acc 52.30%" }
      ],
      interpretation: "Forecast accuracy (MAPE < 1% for Stacking) does not automatically translate into superior trading returns: the active strategies traded sparingly (0–68 trades) with negative Sharpe (-6.24 / -15.47) compared to Buy & Hold (Sharpe 0.6784, max DD -23.29%)."
    },
    businessInsights: [
      "Demonstrated finding: Stacking tree-based and statistical learners substantially reduces price error vs standalone deep sequence models on daily silver data.",
      "Possible application: Risk desks can use the 95%/99% Historical VaR (-2.93% / -4.40% 1-day) and regime monitors for margin sizing, while refining signal thresholds before live execution."
    ],
    visuals: [
      { src: "assets/projects/silver-commodity-forecasting-agent/outputs_plots_ensemble_comparison.png", caption: "Ensemble vs Individual Model Forecast Comparison" },
      { src: "assets/projects/silver-commodity-forecasting-agent/outputs_plots_ensemble_metrics_heatmap.png", caption: "Ensemble Metrics Comparison Heatmap" },
      { src: "assets/projects/silver-commodity-forecasting-agent/outputs_plots_backtest_equity_curves.png", caption: "Out-of-Sample Strategy Backtest Equity Curves (2023–2025)" },
      { src: "assets/projects/silver-commodity-forecasting-agent/outputs_plots_risk_analytics.png", caption: "VaR, CVaR & Drawdown Risk Analytics" },
      { src: "assets/projects/silver-commodity-forecasting-agent/outputs_plots_xgb_shap_1d.png", caption: "XGBoost SHAP Explanations (1-Day Horizon)" },
      { src: "assets/projects/silver-commodity-forecasting-agent/outputs_plots_xgb_1d_test.png", caption: "XGBoost 1-Day Test Forecast" },
      { src: "assets/projects/silver-commodity-forecasting-agent/outputs_plots_prophet_components.png", caption: "Prophet Seasonal & Trend Components" },
      { src: "assets/projects/silver-commodity-forecasting-agent/outputs_plots_lstm_training_1d.png", caption: "LSTM Training History" }
    ],
    challenges: [
      "Active trading rules underperformed passive Buy & Hold during the 2023–2025 bull trend due to conservative signal filtering and commissions.",
      "LSTM suffered high price error (MAPE 19.39%) relative to tree/stacking methods without further sequence re-scaling/tuning."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/silver-commodity-forecasting-agent", type: "github" },
      { label: "Executive Summary Report", url: "https://github.com/Rutuja1423/silver-commodity-forecasting-agent/blob/main/outputs/reports/executive_summary_report.md", type: "doc" },
      { label: "Power BI DAX Library", url: "https://github.com/Rutuja1423/silver-commodity-forecasting-agent/blob/main/outputs/data/powerbi/DAX_Library.md", type: "doc" }
    ]
  },
  {
    slug: "retinaguard-ai",
    repoName: "retinaguard-ai",
    title: "RetinaGuard AI — Explainable Diabetic Retinopathy Screening",
    featuredOrder: 3,
    updatedAt: "2026-07-25",
    primaryCategory: "Deep Learning",
    categories: ["Deep Learning", "Computer Vision", "Machine Learning", "Statistics"],
    dataBadge: "Academic Research Prototype",
    summary: "Academic research prototype using EfficientNet-B0, temperature calibration, 95% bootstrap CIs, Grad-CAM visual explanations, and a live Streamlit web app on IDRiD.",
    thumbnail: "assets/projects/retinaguard-ai/sample_output_Screenshot 2026-07-20 152318.png",
    thumbnailAlt: "RetinaGuard AI live Streamlit application displaying Grad-CAM heatmap overlay on retinal fundus image",
    thumbnailFit: "cover",
    liveUrl: "https://retinaguard-ai-rs-1423.streamlit.app/",
    liveLabel: "View Live Streamlit App",
    liveNote: "Deployed on Streamlit Community Cloud. Note: Streamlit Cloud blocks iframe embedding via security headers, so use the screenshot gallery below or open the live app in a new tab. Academic research prototype — NOT for clinical use.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/retinaguard-ai",
    tools: ["Python", "PyTorch", "timm (EfficientNet-B0)", "Grad-CAM", "Streamlit", "Scikit-learn", "ReportLab", "Pytest", "YAML"],
    overview: "An explainable deep-learning academic research prototype analyzing retinal fundus photographs from the IDRiD dataset to classify DR grade ≥ 2 vs < 2, output temperature-calibrated scores, render Grad-CAM visual influence maps, and enforce responsible AI clinical disclaimers.",
    problemStatement: [
      "Diabetic retinopathy (DR) is a leading cause of preventable blindness, yet deploying black-box medical imaging classifiers without probability calibration, uncertainty intervals, and rigorous leakage prevention creates severe reliability risks.",
      "This research prototype investigates reproducible 5-fold CV training, post-hoc calibration, and Grad-CAM explainability on the small-sample IDRiD benchmark."
    ],
    objectives: {
      goals: [
        "Train an EfficientNet-B0 binary classifier (DR grade ≥ 2) on official IDRiD splits using 5-fold stratified cross-validation.",
        "Select thresholds (Youden's J) and fit temperature scaling strictly on validation data before locking the pipeline.",
        "Generate Grad-CAM visual explanations, 2,000-resample bootstrap confidence intervals, systematic error analysis, and an educational Streamlit app."
      ],
      expectedOutput: "Calibrated DR grade ≥ 2 probability score, Grad-CAM overlay, PDF screening report (`report_generator.py`), and 20 passing Pytest unit tests.",
      intendedUsers: "Academic researchers and ML/biostatistics students (explicitly NOT cleared for clinical diagnosis or patient care)."
    },
    dataset: {
      source: "IDRiD (Indian Diabetic Retinopathy Image Dataset, Aravind Eye Hospital, India)",
      recordsAndFeatures: "516 retinal fundus images total: 413 official training images + 103 official test images (resized to 384×384 RGB); `ppc/reports/error_analysis_report.md` also documents a 10-image sample verification run.",
      structure: "Fundus photographs labeled by DR grades 0–4 (mapped to binary target DR ≥ 2) and DME risk grades.",
      collectionPeriod: "Published in Medical Image Analysis (2020)",
      authenticity: "Public academic medical-imaging dataset (research prototype only)"
    },
    dataCleaning: [
      "Preserved official IDRiD train (413) and test (103) partitions with zero patient/image leakage across folds.",
      "Applied black-border cropping, 384×384 resizing, and ImageNet normalization.",
      "Omitted horizontal flipping during augmentation to preserve anatomical retinal laterality (OD vs OS)."
    ],
    eda: [
      "Audited dataset quality, brightness/sharpness quartiles, and DR/DME grade distributions (`src/data/audit_dataset.py`).",
      "Evaluated error breakdown across DR grades 0–4 and image quality quartiles in `ppc/reports/error_analysis_report.md`."
    ],
    methodology: [
      "Two-stage EfficientNet-B0 transfer learning (frozen head 5 epochs, fine-tuning 15 epochs, seed 42, weighted cross-entropy).",
      "Post-hoc temperature scaling fitted on validation logits (ECE = 0.0954, T = 1.5031, validation threshold = 0.5034, CI [0.4712, 0.5391] in `calibration_summary.json`).",
      "Verified 20 Pytest tests covering baselines, dataset integrity, metrics, preprocessing, and CV splits."
    ],
    results: {
      summary: "Delivered an end-to-end calibrated Streamlit screening prototype with ROC/PR/calibration evaluation and Grad-CAM overlays. Note: the lightweight `ppc/reports/` sample verification artifact (10 low-brightness/low-sharpness sample images with threshold=`inf`) recorded 40% accuracy / 0% sensitivity on that diagnostic stress run, underscoring the prototype's documented limitations.",
      metricsTable: [
        { label: "Calibration Temperature (Val)", col1: "T = 1.5031", col2: "ECE = 0.0954", col3: "Val Threshold 0.5034 [0.4712, 0.5391]" },
        { label: "Diagnostic Error Run (n=10)", col1: "TN=4, FN=6", col2: "Accuracy 40.0%", col3: "Brier Score 0.2491 (locked thresh inf)" },
        { label: "Automated Test Suite", col1: "20 / 20 Pytest Passed", col2: "Baselines, Splits, Metrics", col3: "Preprocessing & Dataset Checks" }
      ],
      interpretation: "Demonstrates disciplined evaluation hygiene (locking thresholds on validation data, reporting bootstrap CIs, and transparently documenting failure modes rather than claiming clinical readiness)."
    },
    businessInsights: [
      "Demonstrated finding: Strict separation of validation threshold selection and post-hoc calibration exposes sensitivity/quality failure modes early.",
      "Possible application: Provides a transparent responsible-AI template (model cards, disclaimers, Grad-CAM caveats) for future clinical research collaborations."
    ],
    visuals: [
      { src: "assets/projects/retinaguard-ai/sample_output_Screenshot 2026-07-20 152318.png", caption: "Live Streamlit App — Grad-CAM Explanation Overlay" },
      { src: "assets/projects/retinaguard-ai/sample_output_Screenshot 2026-07-20 152040.png", caption: "Live Streamlit App — Landing & Disclaimer Screen" },
      { src: "assets/projects/retinaguard-ai/sample_output_Screenshot 2026-07-20 152150.png", caption: "Live Streamlit App — Screening Analysis Summary" },
      { src: "assets/projects/retinaguard-ai/sample_output_Screenshot 2026-07-20 152228.png", caption: "Live Streamlit App — Preprocessing & Normalized Tensor" },
      { src: "assets/projects/retinaguard-ai/sample_output_Screenshot 2026-07-20 152404.png", caption: "Live Streamlit App — ROC & Precision-Recall Curves" },
      { src: "assets/projects/retinaguard-ai/sample_output_Screenshot 2026-07-20 152421.png", caption: "Live Streamlit App — Calibration & Threshold Trade-off" },
      { src: "assets/projects/retinaguard-ai/sample_output_Screenshot 2026-07-20 152439.png", caption: "Live Streamlit App — 95% Bootstrap Confidence Intervals" },
      { src: "assets/projects/retinaguard-ai/sample_output_Screenshot 2026-07-20 152650.png", caption: "Live Streamlit App — Session Inference History" },
      { src: "assets/projects/retinaguard-ai/ppc_reports_figures_roc_curve.png", caption: "Evaluation Figure — ROC Curve" },
      { src: "assets/projects/retinaguard-ai/ppc_reports_figures_calibration_curve.png", caption: "Evaluation Figure — Calibration Curve" },
      { src: "assets/projects/retinaguard-ai/ppc_reports_figures_gradcam_fn_IDRiD_043.png", caption: "Error Analysis — Grad-CAM False Negative (IDRiD_043)" },
      { src: "assets/projects/retinaguard-ai/ppc_reports_figures_gradcam_tn_IDRiD_041.png", caption: "Error Analysis — Grad-CAM True Negative (IDRiD_041)" }
    ],
    challenges: [
      "Small dataset size (516 total images) from a single hospital/camera in India limits cross-population generalization.",
      "Binary DR ≥ 2 simplification loses 5-grade clinical granularity, and Grad-CAM heatmaps are not lesion segmentation masks.",
      "Not clinically validated or regulatory approved; prohibited for clinical diagnosis or triage."
    ],
    links: [
      { label: "View Live Streamlit App", url: "https://retinaguard-ai-rs-1423.streamlit.app/", type: "live" },
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/retinaguard-ai", type: "github" },
      { label: "Model Card", url: "https://github.com/Rutuja1423/retinaguard-ai/blob/main/ppc/reports/model_card.md", type: "doc" },
      { label: "Study Protocol", url: "https://github.com/Rutuja1423/retinaguard-ai/blob/main/ppc/reports/study_protocol.md", type: "doc" }
    ]
  },
  {
    slug: "ab-test-outcome-predictor",
    repoName: "ab-test-outcome-predictor",
    title: "A/B Test Outcome Predictor",
    featuredOrder: 4,
    updatedAt: "2026-10-30",
    primaryCategory: "Machine Learning",
    categories: ["Machine Learning", "Statistics", "Business Analytics", "Data Analytics"],
    dataBadge: "Simulated Experiment Data",
    summary: "ML experimentation framework using XGBoost, Bayesian posteriors, and SHAP to predict Day-14 A/B test winners at Day 5 with 90.7% accuracy, saving ~9 days per test.",
    thumbnail: "assets/projects/ab-test-outcome-predictor/visuals_results_dashboard.png",
    thumbnailAlt: "A/B Test Outcome Predictor Results Dashboard comparing ML accuracy and days saved across checkpoints",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Jupyter Notebook & modular Python package (`src/`); no hosted web deployment.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/ab-test-outcome-predictor",
    tools: ["Python", "Pandas", "NumPy", "SciPy", "Scikit-learn", "XGBoost", "SHAP", "Matplotlib", "Seaborn"],
    overview: "Frames early A/B test outcome forecasting as a leak-free supervised classification task across 1,200 simulated 14-day experiments (16,800 daily snapshots), combining frequentist statistics, Bayesian posteriors, and gradient boosting to anticipate final Day-14 outcomes from partial Day 1–7 trajectories.",
    problemStatement: [
      "Product teams running many concurrent A/B tests often wait 2–4 weeks for fixed-horizon Z-tests to reach statistical significance even when winner/loser signals emerge early.",
      "Can partial early-window data (Days 1–7) accurately predict the final Day-14 two-proportion Z-test decision without row-level data leakage?"
    ],
    objectives: {
      goals: [
        "Simulate 1,200 realistic 14-day experiments (40% positive, 30% negative, 30% null effects).",
        "Engineer 20+ statistical, Bayesian posterior, conversion-trend, and sample-progress features from partial data.",
        "Benchmark Logistic Regression, Random Forest, and XGBoost/Gradient Boosting with experiment-ID-grouped splits and SHAP explainability."
      ],
      expectedOutput: "Multi-checkpoint accuracy/F1 benchmarks (Days 1, 3, 5, 7) vs classical Z-test resolution rates and SHAP feature rankings.",
      intendedUsers: "Product analysts, growth experimentation teams, and data scientists."
    },
    dataset: {
      source: "Simulated by `src/simulate_experiments.py` (`data/simulated_experiments.csv`, `data/experiment_labels.csv`)",
      recordsAndFeatures: "1,200 experiments × 14 daily rows = 16,800 rows; raw attributes include cumulative visitors/conversions per arm, observed lift, device_type, region, traffic_source, segment, experiment_category, and baseline CR.",
      structure: "3-class `final_outcome` determined by Day-14 two-proportion Z-test (`treatment_wins`, `control_wins`, `inconclusive`).",
      collectionPeriod: "14-day simulated experiment windows",
      authenticity: "Simulated / synthetic experiment dataset"
    },
    dataCleaning: [
      "Enforced strict experiment-level train/test splitting by `experiment_id` so all 14 daily rows of an experiment reside in the same split, preventing temporal leakage.",
      "Encoded categorical experiment metadata (`device_type`, `region`, `traffic_source`, `category`) via one-hot encoding."
    ],
    eda: [
      "Examined effect size distributions, lift trajectories over Days 1–14, early lift vs final outcome separation, sample size stability, and segment breakdowns."
    ],
    methodology: [
      "Engineered features in 5 groups: Conversion (`cumulative_lift`, `relative_uplift`, `gap_trend`), Statistical (`z_statistic`, `p_value`, `SE`, `lift_to_se_ratio`), Bayesian (`bayesian_prob_treatment_wins`, expected lift, CI width), Sample Size (`total_visitors`, `sample_size_progress`, balance ratio), and Metadata.",
      "Trained Logistic Regression, Random Forest, and XGBoost/Gradient Boosting classifiers and explained Day-5 predictions with SHAP."
    ],
    results: {
      summary: "ML predictions reached 90.7% accuracy (F1 = 0.905) at Day 5 compared to ~42% Z-test resolution in the README benchmark table, saving ~9 days per experiment (or ~450 experiment-days/quarter across 50 tests).",
      metricsTable: [
        { label: "Day 1 Checkpoint", col1: "74.3% Accuracy", col2: "F1: 0.735", col3: "Z-Test Resolved ~8% | 13 days saved" },
        { label: "Day 3 Checkpoint", col1: "87.4% Accuracy", col2: "F1: 0.870", col3: "Z-Test Resolved ~28% | 11 days saved" },
        { label: "Day 5 Checkpoint (Target)", col1: "90.7% Accuracy", col2: "F1: 0.905", col3: "Z-Test Resolved ~42% | 9 days saved" },
        { label: "Day 7 Checkpoint", col1: "94.0% Accuracy", col2: "F1: 0.940", col3: "Z-Test Resolved ~55% | 7 days saved" }
      ],
      interpretation: "Note: The repository short description notes ~80% while the executed README/dashboard table documents 90.7% at Day 5. Top predictors at Day 5 are `z_statistic`, `bayesian_prob_treatment_wins`, `lift_to_se_ratio`, `cumulative_lift`, and `sample_size_progress`."
    },
    businessInsights: [
      "Demonstrated finding: Combining Bayesian win probability with frequentist signal-to-noise features reliably separates clear winners/losers early.",
      "Possible application: Triage low-stakes experiments for early review while retaining full fixed-horizon or sequential testing for pricing, core UX, and compliance-critical launches."
    ],
    visuals: [
      { src: "assets/projects/ab-test-outcome-predictor/visuals_results_dashboard.png", caption: "Results Dashboard — Accuracy, F1, Z-Test Resolution & Time Savings" },
      { src: "assets/projects/ab-test-outcome-predictor/visuals_model_comparison.png", caption: "Model Comparison Across Checkpoint Days" },
      { src: "assets/projects/ab-test-outcome-predictor/visuals_early_prediction_comparison.png", caption: "Early ML Prediction vs Traditional Z-Test" },
      { src: "assets/projects/ab-test-outcome-predictor/visuals_feature_importance_day5.png", caption: "Top Feature Importance at Day 5" },
      { src: "assets/projects/ab-test-outcome-predictor/visuals_confusion_matrices_xgb.png", caption: "XGBoost Confusion Matrices" },
      { src: "assets/projects/ab-test-outcome-predictor/visuals_eda_lift_over_time.png", caption: "EDA — Observed Lift Over Time" },
      { src: "assets/projects/ab-test-outcome-predictor/visuals_eda_correlation_heatmap.png", caption: "EDA — Feature Correlation Heatmap" },
      { src: "assets/projects/ab-test-outcome-predictor/visuals_stat_baseline_resolution.png", caption: "Statistical Z-Test Resolution Baseline" }
    ],
    challenges: [
      "Simulated parameters do not capture real-world novelty effects, weekday seasonality spikes, or instrumentation outages.",
      "Intended as a proof-of-concept decision-support framework rather than an autonomous shipping gate."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/ab-test-outcome-predictor", type: "github" },
      { label: "Notebook", url: "https://github.com/Rutuja1423/ab-test-outcome-predictor/blob/main/notebooks/AB_Test_Outcome_Predictor.ipynb", type: "doc" }
    ]
  },
  {
    slug: "coffee-sales-analysis",
    repoName: "Coffee_Sales_Analysis",
    title: "Coffee Sales Analytics Dashboard (Power BI)",
    featuredOrder: 5,
    updatedAt: "2026-11-18",
    primaryCategory: "Power BI",
    categories: ["Power BI", "Business Analytics", "Data Analytics"],
    dataBadge: "Retail Transaction Dataset",
    summary: "Interactive Power BI dashboard analyzing 3,553 coffee shop transactions with Power Query, DAX measures, hourly peak tracking (10 AM), and weekday vs weekend revenue splits.",
    thumbnail: "assets/projects/Coffee_Sales_Analysis/readme_dashboard_preview.png",
    thumbnailAlt: "Coffee Trend and Analysis Power BI Dashboard showing ₹112K Total Spend, 3547 Cups Sold, and 10 AM Peak Hours",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Interactive `.pbix` Power BI Desktop file (`Dashboard/coffee_sales_dashboard.pbix`) with full screenshots in repository; Power BI Service public embed link is not published.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/Coffee_Sales_Analysis",
    tools: ["Power BI", "Power Query", "DAX", "Microsoft Excel", "KPI Cards", "Slicers"],
    overview: "An interactive retail Business Intelligence dashboard built in Power BI to examine coffee shop revenue trends, hourly customer traffic, weekday vs weekend purchasing behavior, and product-level demand.",
    problemStatement: [
      "Retail cafes need visibility into when customer demand peaks, which beverages drive volume and revenue, and how weekday traffic differs from weekend patterns to optimize staffing and inventory."
    ],
    objectives: {
      goals: [
        "Examine overall sales performance across transaction-level coffee shop records.",
        "Identify peak customer hours and time-of-day distributions (Morning, Afternoon, Night).",
        "Compare weekday vs weekend spending and analyze product demand across coffee categories."
      ],
      expectedOutput: "Interactive Power BI dashboard (`coffee_sales_dashboard.pbix`) with product image cards, KPI indicators, trend charts, and slicers.",
      intendedUsers: "Cafe operations managers and retail business analysts."
    },
    dataset: {
      source: "Coffee Shop Sales Dataset (`Data/Coffe_sales.csv`)",
      recordsAndFeatures: "3,553 transaction records (3,554 CSV lines including header) across 13 columns (`hour_of_day`, `cash_type`, `money`, `coffee_name`, `Time_of_Day`, `Weekday`, `Month_name`, `Weekdaysort`, `Monthsort`, `Date`, `Time`, `Coffee-type`, `Coffee_Images`). Dashboard displays 3,547 total cups sold.",
      structure: "Time-stamped beverage sales with payment method (`card`/`cash`), drink category, and spend amount.",
      collectionPeriod: "March 2024 – March 2025",
      authenticity: "Public retail coffee sales dataset"
    },
    dataCleaning: [
      "Cleaned, typed, and transformed raw CSV fields using Power Query.",
      "Added sort-order columns (`Weekdaysort`, `Monthsort`) for chronological visual sorting and mapped beverage images."
    ],
    eda: [
      "Tracked monthly spending trend from Mar 2024 to Mar 2025 (peaking at ₹13.9K in Oct 2024 and ₹13.2K in Feb 2025).",
      "Compared day-of-week spend (Tue highest at ₹18.2K down to Sun at ₹13.3K) and time-of-day shares (Night ₹38.19K, Afternoon ₹38.13K, Morning ₹35.93K)."
    ],
    methodology: [
      "Ingested and shaped `Coffe_sales.csv` in Power Query.",
      "Authored DAX measures for Total Spend, Total Cups Sold, Peak Hours Spend, Peak Hours Cups, Weekday/Weekend Spend, and Average Spend.",
      "Designed multi-view Power BI report pages with navigation rail (`Home`, `Orders`, `Shop`, `COFFEE Types`) and interactive product/time slicers."
    ],
    results: {
      summary: "Total revenue reached ₹112K across 3,547 cups sold, with 10 AM identified as the peak sales hour (₹10K spend, 328 cups) and weekdays driving 75% of revenue.",
      metricsTable: [
        { label: "Total Revenue / Cups Sold", col1: "₹112K", col2: "3,547 Cups", col3: "Mar 2024 – Mar 2025" },
        { label: "Peak Sales Hour", col1: "10 AM", col2: "₹10K Spend", col3: "328 Cups Sold" },
        { label: "Weekday vs Weekend", col1: "Weekday: ₹84K (75%)", col2: "Weekend: ₹28K (25%)", col3: "Avg ₹17K vs ₹14K" },
        { label: "Top Products", col1: "Latte & Cappuccino", col2: "Highest demand", col3: "8 beverage categories tracked" }
      ],
      interpretation: "Demand concentrates heavily on weekday mornings (10 AM peak) and Tuesdays, while afternoon and night volumes stay balanced (~₹38K each)."
    },
    businessInsights: [
      "Demonstrated finding: 75% weekday revenue concentration and the 10 AM surge highlight clear staffing and prep-window priorities.",
      "Possible application: Schedule peak barista shifts around 9–11 AM weekdays and run targeted weekend bundles to lift the 25% weekend share."
    ],
    visuals: [
      { src: "assets/projects/Coffee_Sales_Analysis/readme_dashboard_preview.png", caption: "Coffee Trend & Analysis Dashboard Overview" },
      { src: "assets/projects/Coffee_Sales_Analysis/screnshot_Screenshot 2026-11-17 192657.png", caption: "Power BI Report Screenshot 1" },
      { src: "assets/projects/Coffee_Sales_Analysis/screnshot_Screenshot 2026-11-17 193118.png", caption: "Power BI Report Screenshot 2" },
      { src: "assets/projects/Coffee_Sales_Analysis/screnshot_Screenshot 2026-11-17 193216.png", caption: "Power BI Report Screenshot 3" },
      { src: "assets/projects/Coffee_Sales_Analysis/screnshot_Screenshot 2026-11-17 193258.png", caption: "Power BI Report Screenshot 4" }
    ],
    challenges: [
      "Requires Power BI Desktop to interact with live `.pbix` slicers locally; static screenshots are provided for web viewing.",
      "Customer-level IDs are not present, limiting repeat-customer cohort tracking."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/Coffee_Sales_Analysis", type: "github" },
      { label: "Power BI File (.pbix)", url: "https://github.com/Rutuja1423/Coffee_Sales_Analysis/blob/main/Dashboard/coffee_sales_dashboard.pbix", type: "doc" }
    ]
  },
  {
    slug: "veloop-analytics-blueprint",
    repoName: "VELoop",
    title: "VELOOP Rewards — Product Analytics & Data Readiness Blueprint",
    featuredOrder: 6,
    updatedAt: "2026-11-30",
    primaryCategory: "Business Analytics",
    categories: ["Business Analytics", "Data Analytics", "Statistics"],
    dataBadge: "Simulated Blueprint & QA Dataset",
    summary: "Live GitHub Pages analytics blueprint delivering an 88-field Data Dictionary, 32-event Tracking Plan, 34-KPI Catalogue, and cross-sheet DQ audit on simulated user data.",
    thumbnail: "assets/projects/VELoop/blueprint_preview.svg",
    thumbnailAlt: "VELOOP Rewards Analytics Blueprint overview showing 88 Data Dictionary fields, 32 events, 34 KPIs, and 6-layer DQ controls",
    thumbnailFit: "contain",
    liveUrl: "https://rutuja1423.github.io/VELoop/",
    liveLabel: "View Live Blueprint Website",
    liveNote: "Verified live on GitHub Pages (`https://rutuja1423.github.io/VELoop/`, HTTP 200). All dataset counts are explicitly from simulated QA samples, never actual VELOOP production statistics.",
    embedSupported: true,
    githubUrl: "https://github.com/Rutuja1423/VELoop",
    tools: ["HTML5", "CSS3", "JavaScript", "Excel (Formulas & Profiling)", "Data Governance", "Event Tracking", "ER Modeling"],
    overview: "Task 01 Data Analyst Internship blueprint for the VELOOP rewards ecosystem. Defines a complete analytics foundation: what events and entities should be collected, 88 data dictionary fields, 32 `object_action` tracking events, 34 governed KPIs without fabricated targets, and programmatic QA validation across two simulated Excel workbooks.",
    problemStatement: [
      "Early-stage digital rewards products often ship without standardized event schemas, consistent identity keys, or data quality gates, causing broken retention/payout metrics later.",
      "This blueprint establishes pre-launch and post-launch data readiness, gap prioritization, and strict simulated-vs-production governance."
    ],
    objectives: {
      goals: [
        "Audit product data readiness across 14 VELOOP areas and prioritize 12 analytics gaps.",
        "Specify a 12-column Data Dictionary (88 fields), 17-column Event Tracking Plan (32 events), and 34-KPI Catalogue across 7 domains.",
        "Execute Work Package J/K profiling and DQ defect audits (`DQ-001`–`DQ-016`, `EVQ-001`–`EVQ-010`) and publish an interactive web blueprint."
      ],
      expectedOutput: "Two validated Excel workbooks (`VELoop_Rewards_Data_01.xlsx`, `VELOOP_Simulated_User_Behavior_1000.xlsx`), `VALIDATION_Report.md`, Work Package specs, and a live web portal.",
      intendedUsers: "Product managers, analytics engineers, and backend/mobile developers."
    },
    dataset: {
      source: "Two fictional/simulated QA workbooks (`VELoop_Rewards_Data_01.xlsx` & `VELOOP_Simulated_User_Behavior_1000.xlsx`)",
      recordsAndFeatures: "WB1: 1,000 clean users (28 cols) + 1,008 messy audit rows. WB2 (separate synthetic cohort): 1,000 users, 7,913 sessions, 35,704 feature events, 6,916 daily activity rows, 9,846 task attempts, 9,895 milestones, 35,714 audit events.",
      structure: "Multi-sheet simulated user, session, feature event, task activity, and milestone schemas paired with governance registries.",
      collectionPeriod: "Simulated registration window 01 Apr 2026 – 15 Sep 2026",
      authenticity: "Fictional / Simulated QA data only (`SIMULATED — NOT ACTUAL VELOOP DATA`)"
    },
    dataCleaning: [
      "Audited `Users_Messy_Audit` (1,008 rows) detecting 8 duplicate `user_id`s, 2 malformed registration dates (`'N/A'`, `'2026-14-02 12:00'`), 2 shifted timestamps, and 8 single-field nulls.",
      "Audited `10_Event_Data_Quality_Audit` (35,714 rows) detecting 10 duplicate `event_id`s, 5 lowercase `feature_name` values, and 4 trailing-space `'success '` values.",
      "Enforced `completed_task_count <= task_count` on all 6,916 daily rows and reconciled 100% of session counts/exit features against event sequences."
    ],
    eda: [
      "Verified live Excel profiling formulas (`COUNTA`, `COUNTIF`, `MIN`, `MAX`, `AVERAGE`) in `Synthetic_Summary` and `Data_Profiling_Audit`.",
      "Flagged cross-field status drift (`DQ-013`: 31 Inactive/Suspended users marked active in 7d) and 4 `last_login_datetime` drift rows (`DQ-014`)."
    ],
    methodology: [
      "Classified every schema field as `Confirmed (Simulated Schema)`, `Proposed`, or `To Be Verified` in an Assumption & Verification Register.",
      "Designed a 6-layer Data Quality Control Framework (`Application -> Collection -> Raw Data -> Transformation -> Analytics Layer -> Dashboard`).",
      "Authored Work Package specs (`WP-C`, `WP-H` ER Diagram, `WP-N` Developer Handoff, `WP-O` Data Pipeline) and deployed the interactive portal on GitHub Pages."
    ],
    results: {
      summary: "Delivered 88 dictionary fields (exceeding 75+ target), 32 standardized events (exceeding 25+ target), 34 KPIs across 7 domains with zero fabricated company targets, and verified 0 orphan `session_id`s across 9,895 simulated milestones.",
      metricsTable: [
        { label: "Data Dictionary Coverage", col1: "88 Fields (WB1) / 85 (WB2)", col2: "28 Confirmed + 60 Proposed", col3: "0 blank cells across 1,056 cells" },
        { label: "Event Tracking Plan", col1: "32 Standardized Events", col2: "object_action naming", col3: "All 17 spec columns populated" },
        { label: "KPI Catalogue", col1: "34 Governed KPIs", col2: "7 Product Domains", col3: "0 fictional targets" },
        { label: "Simulated Integrity Checks", col1: "1,000 Clean Users", col2: "7,913 Sessions / 35,704 Events", col3: "0 orphan milestones; 19 audit defects caught" }
      ],
      interpretation: "Within the synthetic QA samples, all cross-sheet keys reconcile cleanly; metrics serve strictly as schema and pipeline proof tests rather than real business performance."
    },
    businessInsights: [
      "Demonstrated finding: Automated cross-sheet audit checks caught 19 event-level defects and 31 account-lifecycle status inconsistencies before dashboarding.",
      "Possible application: Engineering teams can adopt `WP-N` acceptance tests and `WP-F` event payloads directly during production instrumentation."
    ],
    visuals: [
      { src: "assets/projects/VELoop/blueprint_preview.svg", caption: "VELOOP Analytics Blueprint Summary (from Repository Specs & Validation Report)" }
    ],
    challenges: [
      "All quantitative figures are simulated; Wallet/Withdrawal and Referral funnel tables were not supplied in simulated data and remain Proposed schemas.",
      "Separate simulated cohorts in WB1 and WB2 share ID ranges (`VLUSR000001`–`1000`) and must not be joined across workbooks."
    ],
    links: [
      { label: "View Live Blueprint Website", url: "https://rutuja1423.github.io/VELoop/", type: "live" },
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/VELoop", type: "github" },
      { label: "Validation Evidence Report", url: "https://github.com/Rutuja1423/VELoop/blob/main/VALIDATION_Report.md", type: "doc" }
    ]
  },
  {
    slug: "healthcare-operations-analysis",
    repoName: "healthcare-operations-analysis",
    title: "Healthcare Operations Intelligence Dashboard",
    featuredOrder: 7,
    updatedAt: "2026-07-25",
    primaryCategory: "SQL",
    categories: ["SQL", "Data Analytics", "Business Analytics", "Power BI"],
    dataBadge: "Simulated Hospital Dataset",
    summary: "MySQL + Python hospital analytics pipeline uncovering a 38.0% 30-day readmission rate and ₹7.21 Lakhs (47%) billing revenue at risk across 6 hospital departments.",
    thumbnail: "assets/projects/healthcare-operations-analysis/dashboards_healthcare_dashboard.png",
    thumbnailAlt: "Healthcare Operations Analysis Combined Dashboard showing Length of Stay, Billing Risk, Monthly Admissions, and KPI Cards",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "SQL scripts + Python matplotlib dashboard generators (`dashboards/`, `screenshots/`); no hosted web deployment.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/healthcare-operations-analysis",
    tools: ["SQL (MySQL)", "Python", "Matplotlib", "Seaborn", "NumPy", "SQL Views & Indexes", "CTEs & Window Functions"],
    overview: "A 6-stage MySQL + Python operational analytics pipeline examining hospital admissions, discharges, Length of Stay (LOS), departmental revenue, readmission gaps, and billing collection risk across January–May 2024.",
    problemStatement: [
      "Hospitals struggle to turn fragmented admission, visit, and billing logs into clear operational visibility—leading to unmonitored readmissions, delayed claim collections, and uneven bed occupancy.",
      "This project builds a normalized SQL pipeline and multi-page KPI dashboard to pinpoint departmental bottlenecks and revenue leakage."
    ],
    objectives: {
      goals: [
        "Clean intentional date defects (NULL discharge dates and swapped admission/discharge dates) via SQL.",
        "Calculate 30-day readmission rates using `LAG()` window functions, CTEs, and self-joins.",
        "Segment billing risk (Paid, Partial, Pending, Denied) and benchmark department LOS against hospital averages."
      ],
      expectedOutput: "6 sequential MySQL scripts, enriched analytical CSVs for Power BI, and 5 publication-grade dashboard PNGs.",
      intendedUsers: "Hospital operations directors, revenue-cycle managers, and healthcare data analysts."
    },
    dataset: {
      source: "Simulated Indian hospital operations dataset (`data/patients.csv`, `visits.csv`, `billing.csv`, `staff.csv`)",
      recordsAndFeatures: "50 patients, 80 visits, 60 billing records, and 15 staff across 6 departments (Cardiology, Neurology, General Medicine, Orthopedics, Pediatrics, Emergency).",
      structure: "Normalized relational schema linking `PATIENTS` -> `VISITS` <- `STAFF` and `PATIENTS` -> `BILLING`.",
      collectionPeriod: "January – May 2024 (simulated)",
      authenticity: "Simulated dataset with intentional data quality defects for SQL cleaning"
    },
    dataCleaning: [
      "Resolved 4 NULL `discharge_date` entries using `IFNULL()` logic in `sql/02_data_cleaning.sql`.",
      "Detected and corrected 2 swapped admission/discharge date records to restore valid Length of Stay calculations."
    ],
    eda: [
      "Profiled LOS distribution (overall avg 5.8 days vs 4.5-day benchmark), identifying Cardiology (8.5 days) and Neurology (7.2 days) as longest-stay units.",
      "Tracked monthly admissions vs discharges (Jan–May 2024) and observed an 18% lower discharge rate on weekends."
    ],
    methodology: [
      "Built normalized DDL + seed data (`01_schema_and_data.sql`) and cleaning queries (`02_data_cleaning.sql`).",
      "Implemented date/readmission analysis (`03_date_analysis.sql` with `DATEDIFF()` and `LAG()`), `CASE`-based risk categorization (`04`), KPI views (`05`), and reusable views/indexes (`06_views_and_indexes.sql`).",
      "Generated combined and 4-page Python visual dashboards plus Power BI CSV exports."
    ],
    results: {
      summary: "Identified a critical 38.0% 30-day readmission rate (nearly double the 15–20% benchmark) and ₹7.21 Lakhs (47% of billed revenue) at risk across Pending and Denied claims, with a 62.3% collection rate.",
      metricsTable: [
        { label: "Average Length of Stay", col1: "5.8 days", col2: "Benchmark: 4.5 days", col3: "Cardiology 8.5d / Neurology 7.2d" },
        { label: "30-Day Readmission Rate", col1: "38.0% (Critical)", col2: "Benchmark: 15–20%", col3: "Driven by Cardiology repeat visits" },
        { label: "Collection Rate & Revenue/Patient", col1: "62.3% Collection", col2: "Benchmark: 85%+", col3: "₹30,484 avg revenue/patient" },
        { label: "Revenue at Risk", col1: "₹7.21 Lakhs (47%)", col2: "7 Pending bills (₹6.04L)", col3: "4 Denied claims (₹1.2L)" }
      ],
      interpretation: "Cardiology generates the highest departmental revenue (₹525K) alongside the longest LOS (8.5 days) and highest readmission pressure, while 7 high-value Pending claims drive most billing risk."
    },
    businessInsights: [
      "Demonstrated finding: Escalating the 7 Pending bills (~₹86,286 avg) and introducing weekend discharge protocols directly target the largest simulated operational bottlenecks.",
      "Possible application: Hospital leadership could deploy SQL views as live operational trackers and build readmission risk scoring on larger patient cohorts."
    ],
    visuals: [
      { src: "assets/projects/healthcare-operations-analysis/dashboards_healthcare_dashboard.png", caption: "Combined Healthcare Operations Intelligence Dashboard" },
      { src: "assets/projects/healthcare-operations-analysis/screenshots_kpi_overview.png", caption: "Executive KPI Overview" },
      { src: "assets/projects/healthcare-operations-analysis/screenshots_department_performance.png", caption: "Department Performance & LOS Comparison" },
      { src: "assets/projects/healthcare-operations-analysis/screenshots_billing_risk_analysis.png", caption: "Billing & Revenue Risk Analysis" },
      { src: "assets/projects/healthcare-operations-analysis/screenshots_patient_flow_insights.png", caption: "Patient Flow & Monthly Throughput Insights" }
    ],
    challenges: [
      "Simulated small-scale sample (50 patients, 80 visits, 60 bills) intended for SQL/BI pipeline demonstration rather than clinical inference.",
      "Projected impact percentages in recommendations (e.g., 30–40% readmission reduction) are proposed operational targets, not measured outcomes."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/healthcare-operations-analysis", type: "github" },
      { label: "Business Insights Report", url: "https://github.com/Rutuja1423/healthcare-operations-analysis/blob/main/docs/business_insights.md", type: "doc" }
    ]
  },
  {
    slug: "train-journey-duration-prediction",
    repoName: "Train_Journey_Duration_Prediction",
    title: "Train Route Analysis & Journey Time Prediction",
    featuredOrder: 8,
    updatedAt: "2026-10-01",
    primaryCategory: "Machine Learning",
    categories: ["Machine Learning", "Data Analytics", "Statistics"],
    dataBadge: "Railway Timetable Dataset",
    summary: "Sysslan IT Solutions Data Science Internship project analyzing 186,074 railway stop records across 11,113 trains, achieving R² = 0.9454 (MAE 58.6 mins) with Linear Regression.",
    thumbnail: "assets/projects/Train_Journey_Duration_Prediction/visualizations_fig3_distance_vs_duration_regression.png",
    thumbnailAlt: "Distance vs Journey Duration Linear Regression fit across 11,113 Indian railway routes",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "6-level modular Python pipeline (`run_all_levels.py`) and `TrainJourneyPredictor` class; no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/Train_Journey_Duration_Prediction",
    tools: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Joblib"],
    overview: "Built during the Sysslan IT Solutions Data Science Internship, this 6-stage pipeline processes 186,074 timetable stop records across 11,113 unique trains and 8,147 stations, solves multi-day midnight wrap-around scheduling via modulo arithmetic, and packages a `TrainJourneyPredictor` regression model.",
    problemStatement: [
      "Railway timetables span multiple days with midnight crossings (`23:55` to `00:10`), making naive time differences invalid.",
      "Quantifying how much journey time comes from moving distance vs intermediate station halts helps timetable planners and passengers estimate travel durations accurately."
    ],
    objectives: {
      goals: [
        "Aggregate 186,074 stop-level records into 11,113 clean route-level observations with accurate multi-day elapsed durations.",
        "Identify top traffic hubs and distance-duration correlations across Indian railway routes.",
        "Train and validate Linear Regression models predicting journey hours from route distance and stop count."
      ],
      expectedOutput: "6 automated pipeline scripts, cleaned route/stop CSVs, 8 diagnostic visualizations, and `TrainJourneyPredictor` (`linear_regression_model.joblib`).",
      intendedUsers: "Railway timetable planners, transport analysts, and travel-time estimation tools."
    },
    dataset: {
      source: "Railway Timetable Dataset (`Dataset1.csv`)",
      recordsAndFeatures: "186,074 stop records, 12 columns, spanning 11,113 unique train routes and 8,147 unique stations (avg distance 348.7 km, median 82 km, max 4,260 km; avg 16.7 stops).",
      structure: "`Train_No`, `Train_Name`, `SEQ`, `Station_Code`, `Station_Name`, `Arrival_Time`, `Departure_Time`, `Distance`, `Source_Station_Name`, `Destination_Station_Name`.",
      collectionPeriod: "Not specified in the repository documentation",
      authenticity: "Public railway timetable dataset"
    },
    dataCleaning: [
      "Confirmed zero missing (`NaN`) values across all 186,074 rows.",
      "Handled origin/terminal `'00:00:00'` boundary markers.",
      "Applied modulo arithmetic `(arr_min - prev_dep_min) % 1440` to compute leg travel and halt times cleanly across overnight and multi-day routes."
    ],
    eda: [
      "Measured strong correlation between route distance and duration (`r = 0.9820`) and stops vs duration (`r = 0.5440`).",
      "Identified busiest stations: CSMT Mumbai (1,027 trains), Kalyan Jn (828), Thane (796), Sealdah (745), Chennai Beach (738), Howrah (699).",
      "Profiled extremes from Vivek Express (4,260 km, 57 stops, 79.7 hrs) to 2 km suburban locals (5 mins)."
    ],
    methodology: [
      "Engineered `Halt_Minutes`, `Leg_Minutes`, `Leg_Distance_KM`, `Cumulative_Duration_Hours`, `Average_Speed_KMH` (network avg 39.6 km/h), `Distance_Per_Stop_KM`, and `Route_Category`.",
      "Trained Scikit-learn `LinearRegression` on an 80/20 split (8,890 train / 2,223 test routes, `random_state=42`) with 5-Fold Cross-Validation."
    ],
    results: {
      summary: "Primary model (Distance + Total Stops) achieved Test R² = 0.9454 (5-fold CV R² = 0.9820), MAE = 0.98 hrs (58.6 mins), and RMSE = 2.62 hrs, revealing an effective moving line speed of 57.8 km/h and ~6.1 minutes delay per station stop.",
      metricsTable: [
        { label: "Model 1 (Distance only)", col1: "MAE 1.12 hrs (67.4m)", col2: "RMSE 2.79 hrs", col3: "Test R² 0.9383 | CV R² 0.9708" },
        { label: "Model 2 Primary (Distance + Stops)", col1: "MAE 0.98 hrs (58.6m)", col2: "RMSE 2.62 hrs", col3: "Test R² 0.9454 | CV R² 0.9820" },
        { label: "Model 3 (Distance + Stops + Halts)", col1: "MAE 0.71 hrs (42.7m)", col2: "RMSE 1.26 hrs", col3: "Test R² 0.9874 | CV R² 0.9886" }
      ],
      interpretation: "Formula `Duration = -0.506 + 0.01729 × Distance + 0.1016 × Stops` decomposes journey time into physical moving speed (1/0.01729 ≈ 57.8 km/h) and ~6.1 minutes penalty per intermediate stop (Vivek Express: 79h 40m actual vs 78h 56m predicted)."
    },
    businessInsights: [
      "Demonstrated finding: Every 10 intermediate stops add roughly 1 hour of schedule duration due to deceleration, platform dwell, and acceleration.",
      "Possible application: Route planners can simulate express vs passenger stop-skipping schedules to quantify end-to-end travel-time savings."
    ],
    visuals: [
      { src: "assets/projects/Train_Journey_Duration_Prediction/visualizations_fig3_distance_vs_duration_regression.png", caption: "Distance vs Journey Duration Regression & Speed Guides" },
      { src: "assets/projects/Train_Journey_Duration_Prediction/visualizations_fig7_actual_vs_predicted.png", caption: "Actual vs Predicted Journey Duration (±10% Corridor)" },
      { src: "assets/projects/Train_Journey_Duration_Prediction/visualizations_fig8_residual_analysis.png", caption: "Residual Error Scatter & Distribution" },
      { src: "assets/projects/Train_Journey_Duration_Prediction/visualizations_fig2_busiest_stations_traffic.png", caption: "Top Busiest Railway Stations & Origin Hubs" },
      { src: "assets/projects/Train_Journey_Duration_Prediction/visualizations_fig1_top_routes_distance_duration.png", caption: "Longest Routes by Distance & Duration" },
      { src: "assets/projects/Train_Journey_Duration_Prediction/visualizations_fig4_distributions_stops_distance_duration.png", caption: "Distributions of Stops, Distance & Duration" },
      { src: "assets/projects/Train_Journey_Duration_Prediction/visualizations_fig5_correlation_heatmap.png", caption: "Route Feature Correlation Heatmap" },
      { src: "assets/projects/Train_Journey_Duration_Prediction/visualizations_fig6_duration_by_distance_bins.png", caption: "Duration Boxplots Across Distance Categories" }
    ],
    challenges: [
      "Predicts scheduled timetable duration rather than real-time operational delays (weather, signaling congestion).",
      "A single linear speed coefficient averages across suburban locals, freight-shared corridors, and high-speed Rajdhani/Shatabdi trains."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/Train_Journey_Duration_Prediction", type: "github" },
      { label: "Model Evaluation Output", url: "https://github.com/Rutuja1423/Train_Journey_Duration_Prediction/blob/main/outputs/level_5_model_evaluation.txt", type: "doc" }
    ]
  },
  {
    slug: "ecommerce-analytics-internship-suite",
    repoName: "Internship",
    title: "DecodeLabs E-Commerce Analytics & BI Suite (Internship)",
    featuredOrder: 9,
    updatedAt: "2026-08-09",
    primaryCategory: "Data Analytics",
    categories: ["Data Analytics", "SQL", "Power BI", "Business Analytics", "Statistics"],
    dataBadge: "Industrial Training Dataset",
    summary: "4-project industrial training suite analyzing 1,200 e-commerce orders ($1.26M+ gross revenue) across Python cleaning, forensic EDA ($519.7K revenue leak), SQLite queries, and Power BI.",
    thumbnail: "assets/projects/Internship/Project_2_charts_05_order_status_financial_impact.png",
    thumbnailAlt: "Order Status Financial Impact chart showing $519.7K revenue leak from Cancelled and Returned orders",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Contains local web portfolio (`index.html`), 8 EDA charts, SQLite notebook, and Power BI `.pbix` + 6-page `dashboard.pdf`; GitHub Pages is not enabled on this repo.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/Internship",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "SciPy", "SQLite", "SQL", "Power BI", "HTML/CSS/JS"],
    overview: "Comprehensive 4-project industrial data analytics suite completed for DecodeLabs Industrial Data Analytics Training (Batch 2026), progressing from raw order data cleaning to outlier forensics, SQLite querying, and a 6-page Power BI executive dashboard.",
    problemStatement: [
      "An e-commerce business generating $1.26M+ in gross orders faced hidden revenue leakage from order cancellations and returns, inconsistent pricing rows, and missing coupon tracking.",
      "Management needed an audited dataset, statistical diagnostics, SQL reporting, and interactive BI dashboards."
    ],
    objectives: {
      goals: [
        "Project 1: Automate missing-value imputation, OrderID uniqueness checks, date/tracking formatting, and `Quantity × UnitPrice` reconciliation.",
        "Project 2: Conduct forensic EDA comparing IQR vs Z-score outlier detection and quantifying revenue lost by order status.",
        "Project 3 & 4: Query segments via SQLite3 (`HAVING`, revenue share) and build an interactive Power BI dashboard (`visualrepresentationdashboard.pbix`)."
      ],
      expectedOutput: "Cleaned dataset (`Cleaned_Dataset.csv`), 8 dark-theme forensic charts, SQLite query notebook, 6-page Power BI report, and interactive HTML summary.",
      intendedUsers: "E-commerce operations, finance, and marketing analytics teams."
    },
    dataset: {
      source: "DecodeLabs E-Commerce Transactions Dataset (`Project_1/Dataset for Data Analytics - Sheet1.csv`)",
      recordsAndFeatures: "1,200 e-commerce orders across 14 attributes representing $1.26M+ ($1,264,761.96) in gross order value across 3,535 total units.",
      structure: "Order ID (`ORDxxxxxx`), Date, Customer ID, Product (Chair, Printer, Laptop, Tablet, Monitor, Desk, Phone), Quantity, UnitPrice, TotalPrice, OrderStatus, PaymentMethod, CouponCode, ReferralSource, TrackingNumber.",
      collectionPeriod: "January 2023 – June 2025",
      authenticity: "Industrial training e-commerce dataset"
    },
    dataCleaning: [
      "Imputed missing `CouponCode` values as `'NoCoupon'` to preserve non-coupon order behavior.",
      "Enforced unique `OrderID` constraints, standardized `Date` to `YYYY-MM-DD`, validated `TRKxxxxxxxx` tracking patterns, and trimmed categorical strings.",
      "Recomputed `Calculated_Total = Quantity × UnitPrice` and rectified row-level `TotalPrice` discrepancies."
    ],
    eda: [
      "Univariate & 5-number summary profiling: `TotalPrice` mean $1,200.75, median $995.80, max $3,456.40, right skewness 0.654.",
      "Outlier forensics: IQR (`Q3 + 1.5×IQR`) detected 8 VIP high-value orders (`> $3,250`), whereas Z-score (`|Z| > 3.0`) flagged 0 outliers due to wide UnitPrice variance inflating SD.",
      "Evaluated monthly revenue trends, referral × coupon performance matrices, and product return patterns."
    ],
    methodology: [
      "Python ETL & statistical forensics (`Project_1/data_analysis.py`, `Project_2/eda_analysis.py`).",
      "In-memory SQLite3 analytical queries (`project_3/sql_data_analysis.ipynb`) covering high-value orders (`>$2,000`), `HAVING` return-rate filters (`>15%`), and payment-method revenue share.",
      "6-page Power BI Executive Dashboard (`project_4/visualrepresentationdashboard.pbix`) covering Executive Overview, Product Performance, Customer Analysis, Sales Trends, Order & Shipping, and Marketing/Coupon Analysis."
    ],
    results: {
      summary: "Diagnosed a $519.7K gross revenue leak (41.09% of $1.26M total) split between Cancelled ($261.3K / 20.7%) and Returned ($258.4K / 20.4%) orders; Chair ($195.6K, 562 units) and Printer ($195.6K, 542 units) led product revenue.",
      metricsTable: [
        { label: "Gross Order Volume", col1: "$1.26M ($1,264,762)", col2: "1,200 Orders / 3,535 Units", col3: "1,189 Customers | AOV ~$1,050" },
        { label: "Fulfilled Revenue", col1: "Delivered: $375.4K (29.7%)", col2: "Shipped: $367.2K (29.1%)", col3: "Combined: 58.8% of gross" },
        { label: "Gross Revenue Leak", col1: "Cancelled: $261.3K (20.7%)", col2: "Returned: $258.4K (20.4%)", col3: "Total Leak: $519.7K (41.09%)" },
        { label: "Outlier Detection", col1: "IQR: 8 VIP Orders (>$3,250)", col2: "Z-Score (|Z|>3): 0 Flagged", col3: "Right-skewed TotalPrice (0.654)" }
      ],
      interpretation: "IQR proved far superior to Z-score for VIP order detection on uniformly dispersed unit prices, and cancellation/return mitigation represents the single largest revenue recovery lever."
    },
    businessInsights: [
      "Demonstrated finding: Over 41% of gross order value fails to convert into realized revenue due to cancellations and returns across all 5 payment methods.",
      "Possible application: Target pre-shipment confirmation workflows and post-purchase quality checks on high-return SKUs and channels."
    ],
    visuals: [
      { src: "assets/projects/Internship/Project_2_charts_05_order_status_financial_impact.png", caption: "Order Status Financial Impact ($519.7K Revenue Leak)" },
      { src: "assets/projects/Internship/Project_2_charts_03_outlier_iqr_vs_zscore.png", caption: "Outlier Forensics: IQR vs Z-Score Comparison" },
      { src: "assets/projects/Internship/Project_2_charts_06_product_performance_returns.png", caption: "Product Performance & Return Rates" },
      { src: "assets/projects/Internship/Project_2_charts_07_referral_coupon_matrix.png", caption: "Referral Source × Coupon Performance Matrix" },
      { src: "assets/projects/Internship/Project_2_charts_08_monthly_sales_trend.png", caption: "Monthly Sales Trend" },
      { src: "assets/projects/Internship/Project_2_charts_01_univariate_distributions.png", caption: "Univariate Feature Distributions" },
      { src: "assets/projects/Internship/Project_2_charts_02_five_number_summary_boxplots.png", caption: "Five-Number Summary Boxplots" },
      { src: "assets/projects/Internship/Project_2_charts_04_correlation_heatmap.png", caption: "Numerical Correlation Heatmap" }
    ],
    challenges: [
      "Training dataset exhibits near-uniform order status splits (~19–21% per status), reflecting structured educational simulation characteristics.",
      "Interactive `.pbix` file requires Power BI Desktop; exported PDF pages and PNG charts document all views."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/Internship", type: "github" },
      { label: "Power BI Report PDF", url: "https://github.com/Rutuja1423/Internship/blob/main/project_4/dashboard.pdf", type: "doc" }
    ]
  },
  {
    slug: "forex-signal-lab",
    repoName: "forex-signal-lab",
    title: "FX Signal Lab — Forex Trading Signals, Backtesting & Risk",
    featuredOrder: 10,
    updatedAt: "2026-10-01",
    primaryCategory: "Machine Learning",
    categories: ["Machine Learning", "Deep Learning", "Forecasting", "Business Analytics", "Power BI"],
    dataBadge: "Market & Backtest Simulation",
    summary: "Multi-currency quantitative framework combining 30+ technical indicators, ML ensembles (XGBoost 81.2%), PPO/DQN RL agents, walk-forward backtesting, Monte Carlo VaR, R Shiny, and Power BI.",
    thumbnail: "assets/projects/forex-signal-lab/visualizations_shap_summary_buy.png",
    thumbnailAlt: "FX Signal Lab SHAP summary plot for BUY signals showing Volatility, Rolling Returns, and Session Overlap features",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Includes local Streamlit dashboard (`visualizations/dashboard.py`), R Shiny app (`r_code/shiny_app/app.R`), and Power BI star schema; no hosted live URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/forex-signal-lab",
    tools: ["Python", "R", "R Shiny", "XGBoost", "Random Forest", "TensorFlow / Keras (LSTM)", "Stable-Baselines3 (PPO/DQN)", "SHAP", "Streamlit", "Power BI (DAX)", "Excel", "Pytest"],
    overview: "Institutional-style quantitative Forex signal generation, walk-forward validation, and risk management platform covering 5 currency pairs (EUR/USD, USD/JPY, GBP/USD, AUD/USD, USD/INR) with parallel Python and R implementations plus Power BI star-schema exports.",
    problemStatement: [
      "Currency markets exhibit shifting volatility regimes, session liquidity differences, and transaction-cost drag (spreads and commissions) that invalidate naive in-sample trading signals.",
      "This capstone framework evaluates whether ML ensembles, technical voting, and RL agents remain robust under walk-forward execution costs and tail-risk stress tests."
    ],
    objectives: {
      goals: [
        "Engineer 30+ technical, volatility, and trading-session features across 2 years of hourly FX data.",
        "Compare Composite Technical Voting, ML models (RF, XGBoost, LSTM), and RL agents (PPO, DQN in a custom Gymnasium environment).",
        "Validate via rolling 6-month train / 3-month test walk-forward backtesting with spreads, $7/lot commissions, SL/TP, Monte Carlo VaR/CVaR, and Half-Kelly sizing."
      ],
      expectedOutput: "Signal engines, SHAP explanations, walk-forward equity logs, R replication scripts, 7 DAX measure files, Excel validation workbook, and 4 real-world FX case studies.",
      intendedUsers: "Quantitative analysts and multi-asset risk teams (Data Analyst Capstone Project 3)."
    },
    dataset: {
      source: "Yahoo Finance hourly OHLCV FX data & generated scenario logs (`data/forex_price_data.csv`, `mc_scenarios.csv`, `trade_log.csv`)",
      recordsAndFeatures: "2 years of hourly OHLCV bars across 5 pairs (EUR/USD, USD/JPY, GBP/USD, AUD/USD, USD/INR) with 30+ technical indicators.",
      structure: "Star schema for Power BI (`dim_currency_pair`, `dim_date`, `dim_strategy`, `dim_time`, `fact_signals`, `fact_trades`) plus CSV attribution outputs.",
      collectionPeriod: "2-year hourly history plus macro case studies (2015–2024)",
      authenticity: "Market price feeds paired with simulated spreads/volumes and Monte Carlo GBM stress scenarios"
    },
    dataCleaning: [
      "Preprocessed hourly OHLCV bars, handled session alignment, and created chronological 60%/test splits (`src/data/preprocessor.py`).",
      "Cross-checked Python outputs against `excel/validation_workbook.xlsx` and R replication scripts."
    ],
    eda: [
      "Analyzed P&L attribution across pairs, volatility regimes, trading sessions (London, NY, Tokyo), and strategy types.",
      "Documented 4 historical FX regime case studies: 2024 JPY Carry Unwind, 2022–23 EUR/USD Parity, 2023–24 USD/INR RBI Intervention, and 2015 EUR/CHF Floor Abandonment."
    ],
    methodology: [
      "Weighted Composite Signal Engine combining EMA crossover (0.25), RSI (0.20), MACD (0.20), Bollinger %B (0.15), and Ichimoku Cloud (0.20).",
      "Trained Random Forest (200 trees), XGBoost, and 20-candle LSTM for 5-hour return direction, plus PPO and DQN agents for 100K timesteps.",
      "Computed Parametric, Historical, and 1,000-path Correlated GBM Monte Carlo 95% VaR/CVaR and Half-Kelly position sizing (capped at 15%/pair)."
    ],
    results: {
      summary: "XGBoost led supervised direction accuracy at 81.2% (RF 78.4%, LSTM 73.9%), and PPO returned +6.2% out-of-sample on EUR/USD; however, unconstrained walk-forward composite trading across 6,141 trades yielded a 44.28% win rate and -$581,917.14 net P&L due to high commission drag.",
      metricsTable: [
        { label: "XGBoost Classifier", col1: "81.2% Accuracy", col2: "5-hour return horizon", col3: "Top SHAP: Vol_5H, Return_60H, Session_Overlap" },
        { label: "Random Forest (200 trees)", col1: "78.4% Accuracy", col2: "5-hour return horizon", col3: "Non-linear indicator ensemble" },
        { label: "LSTM Sequential Network", col1: "73.9% Accuracy", col2: "20-candle lookback", col3: "Temporal sequence baseline" },
        { label: "PPO RL Agent (EUR/USD)", col1: "+6.2% OOS Return", col2: "100K timesteps", col3: "Adaptive trend-reversal policy" },
        { label: "Walk-Forward Composite", col1: "6,141 Trades", col2: "44.28% Win Rate", col3: "-$581,917.14 Net P&L ($7/lot commission drag)" }
      ],
      interpretation: "Honestly distinguishes directional ML accuracy (81.2%) from live execution profitability: excessive trade turnover (6,141 trades) erodes edge via spreads and commissions unless filtered by high-conviction signal thresholds."
    },
    businessInsights: [
      "Demonstrated finding: Transaction-cost-aware walk-forward testing catches over-trading failure modes that raw classification accuracy hides.",
      "Possible application: Deploy XGBoost signals selectively on free-floating pairs with trade-frequency filters, use mean-reversion on managed pairs (USD/INR), and cap exposure with Half-Kelly + CVaR limits."
    ],
    visuals: [
      { src: "assets/projects/forex-signal-lab/visualizations_shap_summary_buy.png", caption: "SHAP Summary — BUY Signal Feature Drivers" },
      { src: "assets/projects/forex-signal-lab/visualizations_shap_summary_hold.png", caption: "SHAP Summary — HOLD Signal Feature Drivers" },
      { src: "assets/projects/forex-signal-lab/visualizations_shap_summary_sell.png", caption: "SHAP Summary — SELL Signal Feature Drivers" }
    ],
    challenges: [
      "High commission drag in composite walk-forward backtesting caused net negative P&L (-$581.9K) without trade-filtering optimization.",
      "DQN overfits range-bound regimes, and standard VaR underestimates sudden central-bank de-pegging liquidity gaps."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/forex-signal-lab", type: "github" },
      { label: "Full Technical Report", url: "https://github.com/Rutuja1423/forex-signal-lab/blob/main/docs/report/forex_signal_report.md", type: "doc" }
    ]
  },
  {
    slug: "sms-spam-classification-ml-dl",
    repoName: "SMS_Spam_Classification_ML_DL",
    title: "SMS Spam Classification Using ML & Bidirectional LSTM",
    featuredOrder: 11,
    updatedAt: "2026-10-30",
    primaryCategory: "NLP",
    categories: ["NLP", "Deep Learning", "Machine Learning"],
    dataBadge: "Public SMS Dataset",
    summary: "Compares 8 classical ML models and a Bidirectional LSTM on SMS messages using NLTK normalization, CountVectorizer, word clouds, and Keras sequences, reaching ~98.16% accuracy.",
    thumbnail: "assets/projects/SMS_Spam_Classification_ML_DL/Images_Figure_14.png",
    thumbnailAlt: "Bidirectional LSTM Training and Validation Loss and Accuracy curves for SMS Spam Detection",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Script/notebook NLP pipeline with saved Keras model (`My_model.h5`) and tokenizer (`My_model.pkl`); not hosted as a web service.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/SMS_Spam_Classification_ML_DL",
    tools: ["Python", "Pandas", "NumPy", "NLTK", "WordCloud", "Scikit-learn", "TensorFlow / Keras (Bi-LSTM)", "Matplotlib", "Seaborn"],
    overview: "End-to-end NLP classification study benchmarking eight classical machine learning algorithms alongside a 6-layer Bidirectional LSTM deep neural network on the SMS Spam Collection dataset.",
    problemStatement: [
      "Unsolicited and fraudulent SMS spam messages affect mobile users globally, making manual moderation impossible.",
      "This project evaluates whether sequential deep learning (Bidirectional LSTM) outperforms bag-of-words ML models on short, noisy SMS text."
    ],
    objectives: {
      goals: [
        "Normalize SMS-specific patterns (emails, URLs, currency symbols, phone numbers, numbers) and apply stopword removal + lemmatization.",
        "Visualize class imbalance, word frequencies, and spam vs ham word clouds.",
        "Benchmark 8 scikit-learn classifiers against a Bidirectional LSTM and export reusable model/tokenizer artifacts."
      ],
      expectedOutput: "15 EDA/confusion-matrix/training-history charts, benchmark comparison, and saved `My_model.h5` + `My_model.pkl`.",
      intendedUsers: "Messaging platform engineers and NLP practitioners."
    },
    dataset: {
      source: "SMS Spam Collection (`Data/spam.csv`, Latin-1 encoded)",
      recordsAndFeatures: "Raw `spam.csv` filtered to `feature` (`ham`/`spam`) and `message` columns, deduplicated prior to split (exact post-dedup count not printed in README).",
      structure: "Binary text classification (`ham` legitimate personal messages vs `spam` promotional/fraudulent messages).",
      collectionPeriod: "Not specified in the repository documentation",
      authenticity: "Public SMS Spam Collection benchmark dataset"
    },
    dataCleaning: [
      "Dropped unnamed empty columns and removed duplicate SMS records (`drop_duplicates`).",
      "Replaced emails (`emailaddr`), URLs (`httpaddr`), currency (`moneysymb`), phone numbers (`phonenumbr`), and numbers (`numbr`) with standardized regex tokens.",
      "Lowercased text, removed English stopwords, and lemmatized tokens via NLTK WordNet."
    ],
    eda: [
      "Plotted class imbalance showing ham messages heavily outnumber spam.",
      "Compared top 30 raw and top 35 preprocessed word frequencies alongside distinct Spam vs Ham word clouds."
    ],
    methodology: [
      "Part 1 (ML): Extracted 1,000-feature Bag-of-Words via `CountVectorizer` on a 75/25 split (`test_size=0.25`, `random_state=42`) and trained 8 classifiers: Logistic Regression, SVC, Gradient Boosting, Multinomial NB, Bagging, Decision Tree, KNN, and Gaussian NB.",
      "Part 2 (DL): Built a Keras `Sequential` model with 64-dim Embedding (vocab 1,000), Bidirectional LSTM (100 units), Dropout (0.3), Dense (20, ReLU), Dropout (0.3), and Sigmoid output; trained 20 epochs with Adam (`lr=0.0001`)."
    ],
    results: {
      summary: "Bidirectional LSTM achieved ~98.16% test accuracy (with 1–1.5% train-validation gap), slightly outperforming Logistic Regression (~97.68%) and SVC (~97.68%).",
      metricsTable: [
        { label: "Bidirectional LSTM (Keras)", col1: "~98.16% Accuracy", col2: "1–1.5% train-val gap", col3: "Best sequential performance" },
        { label: "Logistic Regression & SVC", col1: "~97.68% Accuracy", col2: "~2.32% Error Rate", col3: "Tied best classical ML models" },
        { label: "Gradient Boosting", col1: "~97.45% Accuracy", col2: "~2.55% Error Rate", col3: "Strong spam precision" },
        { label: "Multinomial Naive Bayes", col1: "~97.29% Accuracy", col2: "~2.71% Error Rate", col3: "Balanced ham/spam trade-off" },
        { label: "Gaussian Naive Bayes", col1: "~79.43% Accuracy", col2: "~20.57% Error Rate", col3: "Weakest on sparse BoW counts" }
      ],
      interpretation: "Token normalization (URLs, phone numbers, currency markers) made even linear models highly competitive (~97.7%), while Bidirectional LSTM captured sequential context for an extra ~0.5% accuracy gain."
    },
    businessInsights: [
      "Demonstrated finding: Normalizing domain tokens (`httpaddr`, `moneysymb`, `phonenumbr`) strongly surfaces spam structure before modeling.",
      "Possible application: Lightweight Logistic Regression/SVC can serve ultra-low-latency edge filtering, while Bi-LSTM/transformers handle server-side deep inspection."
    ],
    visuals: [
      { src: "assets/projects/SMS_Spam_Classification_ML_DL/Images_Figure_14.png", caption: "Bidirectional LSTM Training & Validation Curves" },
      { src: "assets/projects/SMS_Spam_Classification_ML_DL/Images_Figure_15.png", caption: "Bidirectional LSTM Confusion Matrix (~98.16% Acc)" },
      { src: "assets/projects/SMS_Spam_Classification_ML_DL/Images_Figure_1.png", caption: "SMS Ham vs Spam Class Distribution" },
      { src: "assets/projects/SMS_Spam_Classification_ML_DL/Images_Figure_3.png", caption: "Spam Messages Word Cloud" },
      { src: "assets/projects/SMS_Spam_Classification_ML_DL/Images_Figure_4.png", caption: "Ham Messages Word Cloud" },
      { src: "assets/projects/SMS_Spam_Classification_ML_DL/Images_Figure_9.png", caption: "Logistic Regression Confusion Matrix" },
      { src: "assets/projects/SMS_Spam_Classification_ML_DL/Images_Figure_11.png", caption: "SVC Confusion Matrix" },
      { src: "assets/projects/SMS_Spam_Classification_ML_DL/Images_Figure_7.png", caption: "Multinomial Naive Bayes Confusion Matrix" }
    ],
    challenges: [
      "Class imbalance creates potential false-negative risk on minority spam without SMOTE or cost-sensitive weighting.",
      "Future upgrades noted in repo: attention layers, DistilBERT/BERT fine-tuning, and REST API deployment."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/SMS_Spam_Classification_ML_DL", type: "github" },
      { label: "Jupyter Notebook", url: "https://github.com/Rutuja1423/SMS_Spam_Classification_ML_DL/blob/main/spam_classification.ipynb", type: "doc" }
    ]
  },
  {
    slug: "financial-behavior-segmentation",
    repoName: "financial_behavior_segmentation",
    title: "Financial Behavior Segmentation & Savings Modeling",
    featuredOrder: 12,
    updatedAt: "2026-05-13",
    primaryCategory: "Statistics",
    categories: ["Statistics", "Machine Learning", "Data Analytics", "Business Analytics"],
    dataBadge: "Synthetic Survey Dataset",
    summary: "Modular Python analytics pipeline analyzing 600 synthetic young-adult survey profiles using Cronbach's Alpha (>0.88), OLS regression (R² = 0.793), PCA, and K-Means clustering.",
    thumbnail: "assets/projects/financial_behavior_segmentation/assets_dashboard_summary.png",
    thumbnailAlt: "Financial Behavior Segmentation Dashboard Summary showing PCA clusters, R² = 0.793, and Disciplined Savers vs Impulse Spenders",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Modular 9-stage Python package (`python -m src.pipeline`) and Jupyter notebook; no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/financial_behavior_segmentation",
    tools: ["Python", "Pandas", "NumPy", "SciPy", "Statsmodels", "Scikit-learn (PCA, K-Means)", "Matplotlib", "Seaborn"],
    overview: "A 9-stage modular statistical and clustering pipeline (`src/`) studying how psychological spending traits (impulse buying, stress spending, financial literacy, saving discipline, budgeting habit) drive savings rates among young adults aged 18–35.",
    problemStatement: [
      "Many young adults struggle with consistent saving despite varying income levels, creating a need for fintech apps to understand behavioral rather than purely demographic drivers.",
      "Can statistical testing, regression, and unsupervised clustering separate actionable behavioral profiles?"
    ],
    objectives: {
      goals: [
        "Validate Likert survey scale reliability via Cronbach's Alpha.",
        "Quantify behavioral predictors of `savings_rate` using Pearson correlation, One-Way ANOVA, and OLS regression.",
        "Segment users via PCA + K-Means and map each cluster to fintech product nudges."
      ],
      expectedOutput: "Modular package outputs, methodology diagram, PCA variance plot, OLS coefficient plot, cluster plot, and dashboard summary.",
      intendedUsers: "Fintech product teams, personal-finance app designers, and behavioral economists."
    },
    dataset: {
      source: "Synthetic survey and spending dataset (`synthetic_financial_behavior_data.csv`)",
      recordsAndFeatures: "600 simulated young-adult participants (ages 18–35) across 41 features.",
      structure: "Demographics (`age`, `gender`, `employment_status`, `city_tier`, `monthly_income`), financials (essential/discretionary expenses, debt, `savings_rate`), and 1–5 Likert behavioral composites.",
      collectionPeriod: "Portfolio simulation (2026)",
      authenticity: "Synthetic / simulated behavioral survey dataset"
    },
    dataCleaning: [
      "Performed schema validation and completeness checks via `src/data_loader.py`.",
      "Engineered 5 composite behavioral scores and `savings_rate = Monthly Savings / Monthly Income` in `src/feature_engineering.py`."
    ],
    eda: [
      "Verified internal scale consistency with Cronbach's Alpha > 0.88 across behavioral constructs.",
      "Observed impulse buying negatively correlates with savings rate (`r = -0.495`), while financial literacy positively correlates with budgeting habit (`r = 0.501`)."
    ],
    methodology: [
      "Hypothesis testing: One-Way ANOVA across employment status (`p = 0.171`, not statistically significant).",
      "Modeling: Statsmodels OLS regression predicting `savings_rate`.",
      "Segmentation: Feature standardization -> PCA dimensionality reduction -> K-Means clustering (`k = 2` selected via Silhouette Score)."
    ],
    results: {
      summary: "OLS regression explained 79.3% of variance in `savings_rate` (R² = 0.793), and K-Means (k = 2, Silhouette = 0.246) separated 331 Disciplined Savers (25.9% avg savings rate) from 269 Impulse Spenders (10.9% avg savings rate).",
      metricsTable: [
        { label: "Scale Reliability (Cronbach's α)", col1: "> 0.88 across constructs", col2: "n = 600 synthetic records", col3: "41 features" },
        { label: "OLS Regression (`savings_rate`)", col1: "R² = 0.793", col2: "Impulse Buying r = -0.495", col3: "Literacy × Budget r = 0.501" },
        { label: "Disciplined Savers (Cluster)", col1: "n = 331 users", col2: "25.9% Avg Savings Rate", col3: "High discipline & budgeting" },
        { label: "Impulse Spenders (Cluster)", col1: "n = 269 users", col2: "10.9% Avg Savings Rate", col3: "Silhouette Score = 0.246" }
      ],
      interpretation: "Employment status did not significantly alter savings rates (p = 0.171), whereas behavioral discipline and impulse control strongly drove outcomes—though the R² = 0.793 reflects low synthetic noise."
    },
    businessInsights: [
      "Demonstrated finding: Behavioral habits separate high vs low savers more clearly than employment categories in the synthetic sample.",
      "Possible application: Fintech apps could deliver spend-cool-off nudges to Impulse Spenders and automated goal/investment tools to Disciplined Savers, validated via real-world A/B tests."
    ],
    visuals: [
      { src: "assets/projects/financial_behavior_segmentation/assets_dashboard_summary.png", caption: "Dashboard Summary — Segments, Drivers & Key Metrics" },
      { src: "assets/projects/financial_behavior_segmentation/assets_cluster_plot.png", caption: "K-Means User Segments in PCA Space" },
      { src: "assets/projects/financial_behavior_segmentation/assets_regression_coefficients.png", caption: "OLS Regression Coefficients for Savings Rate" },
      { src: "assets/projects/financial_behavior_segmentation/assets_heatmap.png", caption: "Behavioral & Financial Correlation Heatmap" },
      { src: "assets/projects/financial_behavior_segmentation/assets_pca_explained_variance.png", caption: "PCA Explained Variance" },
      { src: "assets/projects/financial_behavior_segmentation/assets_methodology_diagram.png", caption: "9-Stage Modular Pipeline Architecture" }
    ],
    challenges: [
      "Synthetic survey data lacks organic real-world noise, inflating OLS R² (0.793) relative to field surveys.",
      "Moderate Silhouette Score (0.246) shows overlapping behavioral profiles; Gaussian Mixture Models (GMM) and real-world A/B holdout validation are recommended next steps."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/financial_behavior_segmentation", type: "github" },
      { label: "Analysis Notebook", url: "https://github.com/Rutuja1423/financial_behavior_segmentation/blob/main/financial_behavior_segmentation_analysis.ipynb", type: "doc" }
    ]
  },
  {
    slug: "emotional-interaction-chatbot",
    repoName: "Emotional_interaction_chatbot06",
    title: "Empathy & AI Emotional Interaction Analysis (Chatbot & Study)",
    featuredOrder: 13,
    updatedAt: "2026-11-01",
    primaryCategory: "Statistics",
    categories: ["Statistics", "Data Analytics", "Machine Learning"],
    dataBadge: "Academic Survey & Streamlit App",
    summary: "Interactive Streamlit research questionnaire app + 5-objective statistical study (n=375) using EFA, K-Means, Two-Way ANOVA, Hierarchical Regression (R²=0.481), and Mediation.",
    thumbnail: "assets/projects/Emotional_interaction_chatbot06/analysis_obj5_mediation.png",
    thumbnailAlt: "Mediation Path Diagram showing Perceived Empathy mediating Personality to Trust in AI",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Includes a Streamlit chatbot-questionnaire (`app.py`) with Google Sheets integration; no hosted public deployment URL is confirmed in the repository.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/Emotional_interaction_chatbot06",
    tools: ["Python", "Streamlit", "Pandas", "NumPy", "SciPy", "Pingouin", "Statsmodels", "Scikit-learn", "Matplotlib", "Seaborn"],
    overview: "Co-authored empirical research application (`Rutuja Shinde` & `Sanman Kadam`) pairing a Streamlit chatbot-style research questionnaire (`app.py`) with five structured statistical analysis modules examining non-user adoption barriers, personality-driven usage, motivation factor structure, perceived empathy/authenticity, and AI vs human emotional trust.",
    problemStatement: [
      "As conversational AI takes on emotional support roles, adoption depends not only on capability but on perceived empathy, authenticity, privacy concerns, and user personality.",
      "This study quantifies what separates Users from Non-Users and tests whether perceived empathy mediates the link between personality traits and trust in AI."
    ],
    objectives: {
      goals: [
        "Objective 1: Quantify non-user perceptions, adoption barriers, and open-ended concerns (n = 105 non-users).",
        "Objective 2: Cluster users (n = 270) by personality traits (K-Means, k=3) and test association with usage frequency and duration.",
        "Objective 3–5: Extract motivation dimensions via EFA, test Personality × Frequency effects on Empathy/Authenticity (Two-Way ANOVA), and run hierarchical regression + mediation on Trust in AI."
      ],
      expectedOutput: "Interactive Streamlit survey interface plus 5 Python/Jupyter statistical reports and 23 analytical plots.",
      intendedUsers: "Academic researchers in human-AI interaction and conversational AI UX designers."
    },
    dataset: {
      source: "Synthetic/research survey dataset (`synthetic_emotional_ai_responses_375_reliable.csv` referenced in scripts) + Google Sheets collector (`app.py`)",
      recordsAndFeatures: "375 participants across 77 variables: 270 AI Users and 105 Non-Users (ages 18–35, Non-User Mean age 26.1, SD 5.3; balanced departments and genders).",
      structure: "1–7 Likert scales for Personality (8 items), Motivation (8), Empathy (6), Authenticity (8), Non-User Authenticity (4), Concerns/Skepticism (4), Openness (6), plus AI vs Human scenario preferences.",
      collectionPeriod: "2026 academic research project",
      authenticity: "Synthetic / academic survey dataset (`synthetic_emotional_ai_responses_375_reliable.csv`) paired with live questionnaire app"
    },
    dataCleaning: [
      "Verified 0 missing values across perception, personality, and outcome scales.",
      "Confirmed all Likert responses fall strictly within bounded [1, 7] ranges and checked IQR outliers (retaining genuine extreme Likert opinions).",
      "Validated internal reliability across all scales (Cronbach's α from 0.8645 to 0.9661)."
    ],
    eda: [
      "Non-user barriers (n=105): 29.5% don't trust AI for emotional advice, 26.7% prefer talking to a real person, 24.8% hadn't considered it, 22.9% privacy concerns.",
      "User usage distribution (n=270): 97 Sometimes (4–8/mo), 65 Frequently (9–15/mo), 58 Rarely (1–3/mo), 50 Very frequently (16+/mo)."
    ],
    methodology: [
      "Objective 1: Cronbach's α, one-sample t-test vs midpoint 4.0, Pearson correlations, Kruskal-Wallis by gender/dept.",
      "Objective 2: Elbow method + K-Means (k=3: Low n=84, Moderate n=106, High n=80), Chi-Square & Kruskal-Wallis tests.",
      "Objective 3: KMO (0.9591) & Bartlett's test (`χ² = 2184.27, p < 0.001`), Varimax EFA (Factor 1 explains 78.8% variance), OLS regression.",
      "Objective 4–5: Shapiro-Wilk, Levene's homogeneity, Two-Way ANOVA with Tukey HSD, Hierarchical Regression, Paired t-test / Wilcoxon, and Mediation (`Personality -> Empathy -> Trust`)."
    ],
    results: {
      summary: "Hierarchical regression explained 48.1% of variance in Trust in AI (R² = 0.4810, Adj R² = 0.4712). Personality significantly shaped usage frequency (p = 0.0213), perceived empathy (F = 23.85, p < 0.0001), and trust—with Perceived Empathy partially mediating Personality -> Trust (indirect effect ab = 0.1808 vs direct c' = 0.1738).",
      metricsTable: [
        { label: "Scale Reliability (Cronbach's α)", col1: "Personality α = 0.9661", col2: "Motivation α = 0.9615", col3: "Empathy 0.9266 | Auth 0.9453" },
        { label: "Obj 2: Personality × Frequency", col1: "χ² = 14.872, p = 0.0213*", col2: "Kruskal-Wallis H = 12.03", col3: "Duration not sig (p = 0.7103)" },
        { label: "Obj 4: Two-Way ANOVA", col1: "Empathy F = 23.85, p < 0.0001", col2: "Authenticity F = 7.71, p = 0.0006", col3: "Partial η² = 0.1561 (Empathy)" },
        { label: "Obj 5: Trust Regression & Mediation", col1: "Step 3 R² = 0.4810", col2: "Indirect (ab) = 0.1808", col3: "AI Trust M=4.081 vs Human-cmp M=3.938" }
      ],
      interpretation: "Perceived empathy (`r = 0.502`) and motivation (`r = 0.635`) correlate strongly with Trust in AI; users rated trust in AI slightly higher than the AI-vs-human comparison midpoint (`t = 2.463, p = 0.0144, d = 0.184`), while non-users emphasized privacy and human preference."
    },
    businessInsights: [
      "Demonstrated finding: Perceived empathy mediates roughly half of the personality-to-trust relationship (`ab = 0.1808` of total `c = 0.3545`).",
      "Possible application: Conversational AI platforms can build adoption among cautious non-users by emphasizing data privacy transparency (`26.7%` open-ended conditional willingness) and calibrating empathetic tone."
    ],
    visuals: [
      { src: "assets/projects/Emotional_interaction_chatbot06/analysis_obj5_mediation.png", caption: "Objective 5 — Mediation Model (Personality -> Empathy -> Trust)" },
      { src: "assets/projects/Emotional_interaction_chatbot06/analysis_obj5_ai_vs_human.png", caption: "Objective 5 — Trust in AI vs Human Support" },
      { src: "assets/projects/Emotional_interaction_chatbot06/analysis_obj4_interaction_plots.png", caption: "Objective 4 — Personality × Frequency Interaction Plots" },
      { src: "assets/projects/Emotional_interaction_chatbot06/analysis_obj3_factor_loadings.png", caption: "Objective 3 — EFA Motivation Factor Loadings" },
      { src: "assets/projects/Emotional_interaction_chatbot06/analysis_obj2_personality_clusters.png", caption: "Objective 2 — K-Means Personality Clusters" },
      { src: "assets/projects/Emotional_interaction_chatbot06/analysis_obj1_nonuse_reasons.png", caption: "Objective 1 — Non-User Adoption Barriers" },
      { src: "assets/projects/Emotional_interaction_chatbot06/analysis_obj5_trust_violin.png", caption: "Objective 5 — Trust Score Violin Distributions" },
      { src: "assets/projects/Emotional_interaction_chatbot06/assets_hero_hands.png", caption: "Streamlit Questionnaire App Hero Visual" }
    ],
    challenges: [
      "Analysis scripts run on a synthetic 375-participant survey CSV (`synthetic_emotional_ai_responses_375_reliable.csv`), so findings validate the statistical pipeline rather than general population claims.",
      "Co-authored research project with Sanman Kadam."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/Emotional_interaction_chatbot06", type: "github" },
      { label: "Streamlit Survey App Source", url: "https://github.com/Rutuja1423/Emotional_interaction_chatbot06/blob/main/app.py", type: "doc" }
    ]
  },
  {
    slug: "wine-recommendation-nlp",
    repoName: "wine-recommendation-nlp",
    title: "Wine Recommendation System Using NLP & DistilBERT",
    featuredOrder: 14,
    updatedAt: "2026-10-01",
    primaryCategory: "NLP",
    categories: ["NLP", "Deep Learning", "Data Analytics"],
    dataBadge: "Public Wine Reviews Dataset",
    summary: "Semantic wine recommender on 130K Wine Enthusiast reviews using Hugging Face DistilBERT 768-dim embeddings, NMSLIB HNSW cosine search, and t-SNE cluster visualization.",
    thumbnail: "assets/projects/wine-recommendation-nlp/outputs_wine_tsne_visualization.png",
    thumbnailAlt: "t-SNE 2D projection of 768-dimensional DistilBERT wine review embeddings",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Python script and Jupyter Notebook (`wine_recommendation_nlp.ipynb`); no hosted web interface.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/wine-recommendation-nlp",
    tools: ["Python", "Pandas", "NumPy", "Sentence Transformers (DistilBERT)", "NMSLIB (HNSW)", "Scikit-learn (t-SNE)", "Matplotlib", "Seaborn"],
    overview: "Builds a semantic wine search and recommendation engine from 129,971 Wine Enthusiast reviews by encoding expert tasting notes into 768-dimensional DistilBERT embeddings and indexing them with an NMSLIB HNSW nearest-neighbor graph.",
    problemStatement: [
      "Traditional price or star-rating filters cannot match a drinker's nuanced natural-language flavor description (e.g., 'dry and fruity' or 'high acidity taste tart and zesty') across 130,000+ bottles.",
      "Semantic vector embeddings bridge free-text flavor intent with sommelier tasting descriptions."
    ],
    objectives: {
      goals: [
        "Clean and explore 129,971 wine reviews across countries, grape varieties, price tiers, and quality points.",
        "Identify best-value wines (89+ points under $25).",
        "Encode wine descriptions with `distilbert-base-uncased` and build a sub-linear NMSLIB HNSW cosine similarity index + t-SNE map."
      ],
      expectedOutput: "Top-20 semantic wine retrieval function (`find_best_wine`), 5 EDA bar charts, and 2D t-SNE embedding scatter plot.",
      intendedUsers: "Wine e-commerce platforms, sommeliers, and NLP recommendation engineers."
    },
    dataset: {
      source: "Wine Enthusiast Reviews via Kaggle (`data/winemag-data-130k-v2.csv`)",
      recordsAndFeatures: "129,971 initial reviews across 14 columns (`country`, `description`, `points` 80–100, `price` USD, `variety`, `winery`, `title`, `region_1`, `region_2`); semantic index runs on a 1% sample (`subset = df.sample(frac=0.01)`) after deduplication and null-price removal.",
      structure: "Tabular metadata paired with unstructured expert review text.",
      collectionPeriod: "Not specified in the repository documentation",
      authenticity: "Public Wine Enthusiast dataset"
    },
    dataCleaning: [
      "Dropped duplicate `description` rows to ensure unique review texts.",
      "Dropped records with null `price` values prior to value-for-money and semantic indexing analysis."
    ],
    eda: [
      "Country breakdown showed the US leads review volume, followed by France and Italy.",
      "Pinot Noir and Chardonnay ranked highest in review frequency; identified top-rated (100-point) and highest-price luxury varieties alongside top value varieties under $25 with ≥89 points."
    ],
    methodology: [
      "Encoded wine descriptions into 768-dim vectors using `SentenceTransformer('distilbert-base-uncased')`.",
      "Indexed embeddings in `nmslib` using `method='hnsw'` and `space='cosinesimil'` (`post=2`).",
      "Retrieved top-20 semantic matches for natural-language taste queries and projected embeddings to 2D via `TSNE(n_components=2, random_state=42)`."
    ],
    results: {
      summary: "Successfully retrieved semantically aligned wines for queries like `'dry and fruity'` and `'high acidity taste tart and zesty'` (matching descriptions with 'sour', 'harsh', 'rough' flavor notes even without exact keyword overlap).",
      metricsTable: [
        { label: "Raw Dataset", col1: "129,971 rows × 14 cols", col2: "Deduplicated + non-null price", col3: "1% sample encoded for fast index" },
        { label: "Embedding Model", col1: "distilbert-base-uncased", col2: "768 dimensions", col3: "Cosine similarity HNSW index" },
        { label: "Retrieval Output", col1: "Top-20 nearest wines", col2: "Sub-linear ANN lookup", col3: "2D t-SNE semantic map" }
      ],
      interpretation: "Demonstrates semantic flavor matching over keyword lookup; formal offline precision@k / user relevance ratings were not collected."
    },
    businessInsights: [
      "Demonstrated finding: Best-value filtering (`points >= 89` and `price < $25`) isolates affordable high-rated bottles across varieties.",
      "Possible application: Beverage retailers can combine semantic embedding search with metadata filters (country, price cap, variety) inside a Streamlit/Flask storefront."
    ],
    visuals: [
      { src: "assets/projects/wine-recommendation-nlp/outputs_wine_tsne_visualization.png", caption: "2D t-SNE Visualization of Wine Review Embeddings" },
      { src: "assets/projects/wine-recommendation-nlp/outputs_best_value_wines.png", caption: "Lowest-Priced High-Quality Wines (89+ Points, <$25)" },
      { src: "assets/projects/wine-recommendation-nlp/outputs_highest_quality_varieties.png", caption: "Highest Quality Wine Varieties" },
      { src: "assets/projects/wine-recommendation-nlp/outputs_most_expensive_varieties.png", caption: "Most Expensive Wine Varieties" },
      { src: "assets/projects/wine-recommendation-nlp/outputs_top_countries.png", caption: "Wine Reviews by Country" },
      { src: "assets/projects/wine-recommendation-nlp/outputs_top_varieties.png", caption: "Top 10 Reviewed Wine Varieties" }
    ],
    challenges: [
      "NMSLIB index was built on a 1% sample (`frac=0.01`) in the notebook to manage compute time; scaling to all ~120K unique wines requires GPU batch encoding.",
      "No interactive web UI or user-rating ground truth exists yet for quantitative Precision@K evaluation."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/wine-recommendation-nlp", type: "github" },
      { label: "Jupyter Notebook", url: "https://github.com/Rutuja1423/wine-recommendation-nlp/blob/main/wine_recommendation_nlp.ipynb", type: "doc" }
    ]
  },
  {
    slug: "ai-trust-behavior-analysis",
    repoName: "ai-trust-behavior-analysis",
    title: "Emotional Intelligence & Trust in Agentic AI",
    featuredOrder: 15,
    updatedAt: "2026-07-25",
    primaryCategory: "Statistics",
    categories: ["Statistics", "Machine Learning", "Data Analytics"],
    dataBadge: "Simulated Survey Dataset",
    summary: "Statistical and mediation analysis (n=500) proving Perceived Empathy mediates 41.7% of Emotional Intelligence's effect on Trust in AI, plus 2 K-Means trust segments.",
    thumbnail: "assets/projects/ai-trust-behavior-analysis/visuals_cluster_plot.png",
    thumbnailAlt: "K-Means User Trust Segmentation Plot separating High Engagement & Trust vs Cautious & Reserved segments",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Modular Python package (`src/`) and Jupyter notebook; no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/ai-trust-behavior-analysis",
    tools: ["Python", "Pandas", "NumPy", "SciPy", "Statsmodels", "Scikit-learn (K-Means)", "Matplotlib", "Seaborn"],
    overview: "Investigates the psychological mechanism linking user Emotional Intelligence (EI) to Trust in Agentic AI across 500 simulated young-adult survey respondents using psychometric reliability checks, hypothesis tests, multiple regression, bootstrap mediation, and K-Means segmentation.",
    problemStatement: [
      "Trust in autonomous conversational AI depends on emotional perception as well as technical accuracy.",
      "Does user Emotional Intelligence drive trust directly, or is that trust transmitted through Perceived Empathy?"
    ],
    objectives: {
      goals: [
        "Validate 5 multi-item Likert constructs (EI, Trust, Perceived Empathy, Reliance, Comfort) via Cronbach's Alpha.",
        "Test group differences by Gender (Welch's t-test) and Daily AI Usage (One-way ANOVA).",
        "Fit baseline regression, test Perceived Empathy as a mediator (Sobel + 1,000-resample Bootstrap), and segment users via K-Means."
      ],
      expectedOutput: "Psychometric reliability report, regression & mediation coefficients, 2 behavioral segments, and 3 diagnostic plots.",
      intendedUsers: "Behavioral data scientists and conversational AI product designers."
    },
    dataset: {
      source: "Simulated multivariate normal behavioral survey (`data/ei_ai_trust_data.csv`)",
      recordsAndFeatures: "500 simulated respondents (aged 18–35) across 28 Likert items (10 EI, 6 Trust, 5 Empathy, 4 Reliance, 3 Comfort) plus Age, Gender, and Daily AI Usage.",
      structure: "Discretized 1–5 ordinal Likert items with N(0, 0.2) response variance and 2% simulated random item missingness.",
      collectionPeriod: "May 2026 simulation",
      authenticity: "Simulated / synthetic behavioral survey dataset"
    },
    dataCleaning: [
      "Checked for duplicate rows and handled 2% simulated item-level missingness via row-wise mean imputation in `src/data_processing.py`.",
      "Verified all 5 scale Cronbach's Alpha values exceeded 0.70 (EI 0.871, Trust 0.880, Empathy 0.800, Reliance 0.791, Comfort 0.725)."
    ],
    eda: [
      "Observed strong positive correlation between EI and Trust (`r = 0.436, p < 0.001`).",
      "Welch's t-test showed no gender trust gap (`t = -0.128, p = 0.898`), whereas One-Way ANOVA showed significant trust differences across AI usage groups (`F(2,497) = 4.849, p = 0.008`, High=3.86 vs Low=3.63)."
    ],
    methodology: [
      "Multiple Linear Regression (Trust ~ EI + Age + Gender + Daily AI Usage), rising from R² = 21.2% (baseline) to 31.0% when adding Perceived Empathy.",
      "4-step Mediation Modeling with Sobel Z-test and 1,000-resample Bootstrap 95% CI.",
      "K-Means clustering validated with Silhouette analysis (`k = 2`, Silhouette = 0.273)."
    ],
    results: {
      summary: "EI strongly predicted Trust (`β = 0.526, p < 0.001`, baseline R² = 21.2%). Mediation confirmed partial mediation via Perceived Empathy (`ab = 0.220`, Sobel Z = 7.006, p < 0.001, Bootstrap 95% CI [0.160, 0.288]), explaining 41.7% of EI's total effect.",
      metricsTable: [
        { label: "Baseline OLS Regression", col1: "R² = 21.2% (Adj 20.3%)", col2: "EI β = 0.526 (p < 0.001)", col3: "Low Usage β = -0.258 (p < 0.001)" },
        { label: "Mediation (Perceived Empathy)", col1: "Indirect ab = 0.220", col2: "41.7% Mediated", col3: "Bootstrap 95% CI [0.160, 0.288]" },
        { label: "Segment 0: High Engagement", col1: "n = 263", col2: "Trust Mean = 4.20", col3: "EI 3.72 | Empathy 3.98 | Comfort 4.27" },
        { label: "Segment 1: Cautious/Reserved", col1: "n = 237", col2: "Trust Mean = 3.29", col3: "EI 3.08 | Empathy 3.20 | Comfort 3.59" }
      ],
      interpretation: "Within the simulated survey, higher EI fosters trust partly because emotionally intelligent users perceive greater empathy from AI agents, while familiarity (higher daily usage) reinforces trust."
    },
    businessInsights: [
      "Demonstrated finding: Perceived empathy accounts for 41.7% of the EI-to-Trust pathway, while low-usage cohorts exhibit significantly lower trust.",
      "Possible application: Onboarding flows and transparent, empathetic response framing can help convert 'Cautious & Reserved' users."
    ],
    visuals: [
      { src: "assets/projects/ai-trust-behavior-analysis/visuals_cluster_plot.png", caption: "K-Means Trust Segments (n=263 vs n=237)" },
      { src: "assets/projects/ai-trust-behavior-analysis/visuals_regression_line.png", caption: "Regression Relationship: Emotional Intelligence vs Trust in AI" },
      { src: "assets/projects/ai-trust-behavior-analysis/visuals_correlation_heatmap.png", caption: "Construct Correlation Heatmap" }
    ],
    challenges: [
      "Dataset is simulated via a multivariate normal generator targeting `r` in 0.30–0.55; empirical human field studies are needed to confirm real-world effect sizes.",
      "Cross-sectional survey design cannot prove temporal causality."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/ai-trust-behavior-analysis", type: "github" },
      { label: "Analysis Notebook", url: "https://github.com/Rutuja1423/ai-trust-behavior-analysis/blob/main/notebook/ei_ai_trust_analysis.ipynb", type: "doc" }
    ]
  },
  {
    slug: "causal-ab-testing-framework",
    repoName: "causal-ab-testing-framework",
    title: "E-Commerce Causal A/B Testing Framework",
    featuredOrder: 16,
    updatedAt: "2026-10-30",
    primaryCategory: "Statistics",
    categories: ["Statistics", "Data Analytics", "Business Analytics"],
    dataBadge: "Simulated Experiment Data",
    summary: "Causal A/B experimentation framework (n=10,000) using Z-tests, power analysis, and confounder-adjusted logistic regression to prevent a -9.5% conversion drop ($1.2M loss).",
    thumbnail: "assets/projects/causal-ab-testing-framework/assets_revenue_impact.png",
    thumbnailAlt: "Conversion and Revenue Impact Analysis recommending Do Not Launch for One-Click Checkout variant",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Python modules, unit tests (`pytest tests/`), and Jupyter notebook; no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/causal-ab-testing-framework",
    tools: ["Python", "Pandas", "NumPy", "SciPy", "Statsmodels / Scikit-learn", "Matplotlib", "Pytest"],
    overview: "End-to-end A/B experiment evaluation framework demonstrating frequentist proportion Z-tests, Welch's T-tests, statistical power / MDE validation, Sample Ratio Mismatch awareness, and confounder-adjusted logistic regression on simulated e-commerce checkout data.",
    problemStatement: [
      "Product teams often launch new UX flows (such as 'One-Click Checkout') based on naive snapshots without controlling for device mix, customer tenure, or statistical power.",
      "This framework tests a hypothesized checkout variant and demonstrates how rigorous causal & business-impact analysis prevents shipping value-destroying changes."
    ],
    objectives: {
      goals: [
        "Run two-proportion Z-tests and 95% confidence intervals on conversion rates (`src/frequentist_ab.py`).",
        "Control for confounders (`device_type`, `customer_type`, `cart_value`) using logistic regression odds ratios.",
        "Validate test power (`src/power_analysis.py`), project annualized revenue impact, and cover statistical helpers with `pytest` unit tests."
      ],
      expectedOutput: "Automated notebook (`Conversion_Optimization_Analysis.ipynb`), 3 visual charts, unit tests, and a clear `[DO NOT LAUNCH]` decision memo.",
      intendedUsers: "Product managers, growth analysts, and experimentation engineers."
    },
    dataset: {
      source: "Simulated by `src/data_generator.py` (`generate_ab_data`)",
      recordsAndFeatures: "10,000 simulated e-commerce user sessions across 7 columns (`user_id`, `group` Control/Variant, `device_type`, `customer_type`, `cart_value`, `time_spent_mins`, `converted`).",
      structure: "50/50 Control vs Variant assignment; `Mobile` (60%), `Desktop` (30%), `Tablet` (10%); `New` (40%) vs `Returning` (60%).",
      collectionPeriod: "Simulated experiment sample",
      authenticity: "Simulated / synthetic e-commerce A/B dataset (explicitly illustrative parameters)"
    },
    dataCleaning: [
      "Handled ~5% injected missing values in `time_spent_mins` and clipped continuous bounds (`cart_value` $5–$500, `time_spent_mins` 1–60).",
      "Validated trial counts and variance inputs with defensive checks in `FrequentistABTesting`."
    ],
    eda: [
      "Segmented conversion rates across device types (`Mobile`, `Desktop`, `Tablet`) and customer status (`New`, `Returning`).",
      "Checked covariate balance and baseline conversion differences."
    ],
    methodology: [
      "Frequentist two-sided Z-test for proportions and Welch's T-test for continuous metrics.",
      "Causal inference via Logistic Regression controlling for device, customer type, and cart value to estimate adjusted odds ratios.",
      "Unit-tested statistical calculations via `tests/test_stats.py`."
    ],
    results: {
      summary: "The 'One-Click Checkout' variant caused a ~9.5% relative drop in conversion (p < 0.05) and reduced conversion odds by ~14% (adjusted Odds Ratio ≈ 0.86) even after controlling for demographics—leading to a `[DO NOT LAUNCH]` decision avoiding a projected ~$1.2M/year revenue loss. (Note: a stray sentence in the README conclusion mistakenly mentions improvement, whereas the executive decision box, code, and key findings all document the -9.5% loss & Do Not Launch outcome.)",
      metricsTable: [
        { label: "Relative Conversion Lift", col1: "-9.5% Relative Drop", col2: "p < 0.05", col3: "Statistically significant degradation" },
        { label: "Adjusted Odds Ratio", col1: "O.R. ≈ 0.86 (~ -14% odds)", col2: "Logistic Regression", col3: "Controls for device, tenure, cart value" },
        { label: "Business Recommendation", col1: "DO NOT LAUNCH", col2: "~$1.2M/yr loss avoided", col3: "Power & Pytest validated" }
      ],
      interpretation: "Demonstrates how holding negative confounders constant confirms true treatment harm and prevents costly product regressions."
    },
    businessInsights: [
      "Demonstrated finding: Shipping unvalidated UX changes can quietly erode conversion across key segments like mobile shoppers.",
      "Possible application: Integrate SRM checks, power calculators, and confounder-adjusted regression into release pipelines."
    ],
    visuals: [
      { src: "assets/projects/causal-ab-testing-framework/assets_revenue_impact.png", caption: "Projected Annualized Revenue Impact & Conversion Lift" },
      { src: "assets/projects/causal-ab-testing-framework/assets_odds_ratio_plot.png", caption: "Causal Logistic Regression Odds Ratio Plot" },
      { src: "assets/projects/causal-ab-testing-framework/assets_conversion_rate.png", caption: "Segment Conversion Rate Analysis by Device Type" }
    ],
    challenges: [
      "Simulated dataset uses illustrative logistic log-odds coefficients rather than live telemetry.",
      "README conclusion paragraph contains a minor text typo contradicting the `[DO NOT LAUNCH]` executive banner and `data_generator.py` negative treatment spec."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/causal-ab-testing-framework", type: "github" },
      { label: "Notebook", url: "https://github.com/Rutuja1423/causal-ab-testing-framework/blob/main/Conversion_Optimization_Analysis.ipynb", type: "doc" }
    ]
  },
  {
    slug: "covid19-time-series-forecasting",
    repoName: "covid19-time-series-forecasting",
    title: "COVID-19 Time Series Forecasting (LR, ANN & LSTM)",
    featuredOrder: 17,
    updatedAt: "2026-10-01",
    primaryCategory: "Forecasting",
    categories: ["Forecasting", "Deep Learning", "Machine Learning"],
    dataBadge: "Public OWID Pandemic Data",
    summary: "Compares Linear Regression, Feedforward ANN, and LSTM using 14-day lag features on US COVID-19 daily cases (Jan 2020–May 2021), where ANN (R²=0.875) & LR beat LSTM.",
    thumbnail: "assets/projects/covid19-time-series-forecasting/outputs_covid19_model_predictions.png",
    thumbnailAlt: "Actual vs Predicted US COVID-19 daily cases comparing Linear Regression, ANN, and LSTM",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Python script & Jupyter notebook (`src/covid19_time_series_forecasting.py`); no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/covid19-time-series-forecasting",
    tools: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow / Keras (ANN, LSTM)", "Matplotlib"],
    overview: "Converts daily US COVID-19 case counts into a 14-day lagged supervised forecasting problem to empirically compare classical Linear Regression against deep learning architectures (ANN and LSTM) under chronological evaluation.",
    problemStatement: [
      "Epidemiological case series display sharp waves, reporting noise, and regime shifts where deep recurrent networks are often assumed to outperform linear baselines.",
      "This project tests whether LSTM actually beats simpler ANN and Linear Regression models on 14-day lagged US case counts."
    ],
    objectives: {
      goals: [
        "Preprocess Our World in Data US COVID-19 daily new cases (Jan 2020 – May 2021).",
        "Construct 14-day lag features (`t-14` ... `t-1` -> `t`) with strict chronological 70/30 splitting and leak-free MinMax scaling.",
        "Benchmark Linear Regression, ANN, and LSTM using RMSE, MAE, R², and training/validation loss curves."
      ],
      expectedOutput: "Comparison table (`model_comparison_results.csv`), prediction plot, and ANN/LSTM loss curves.",
      intendedUsers: "Forecasting analysts and ML practitioners studying model complexity vs generalization."
    },
    dataset: {
      source: "Public COVID-19 Dataset — Our World in Data (`data/covid-data.csv`)",
      recordsAndFeatures: "United States daily observations (`January 2020 – May 2021`), transformed into 14-day lag features predicting daily new cases.",
      structure: "Univariate daily time series converted to 14 supervised lag columns.",
      collectionPeriod: "January 2020 – May 2021",
      authenticity: "Public epidemiological dataset (Our World in Data)"
    },
    dataCleaning: [
      "Replaced missing daily values with zero and clipped negative reporting corrections to zero.",
      "Fitted `MinMaxScaler` strictly on the 70% chronological training split before transforming the 30% test split (no shuffling)."
    ],
    eda: [
      "Tracked US pandemic waves and evaluated training vs validation convergence via ANN and LSTM loss curves."
    ],
    methodology: [
      "Constructed 14-day sliding lag windows.",
      "Trained OLS Linear Regression baseline, Feedforward ANN, and LSTM sequential network in TensorFlow/Keras.",
      "Evaluated out-of-sample test performance using RMSE, MAE, and R²."
    ],
    results: {
      summary: "ANN achieved the lowest RMSE (23,946) and highest R² (0.875), closely matched by Linear Regression (RMSE 24,032, MAE 15,071, R² 0.874), while LSTM underperformed both (RMSE 31,426, R² 0.785).",
      metricsTable: [
        { label: "Artificial Neural Network (ANN)", col1: "RMSE: 23,946", col2: "MAE: 15,964", col3: "R²: 0.875 (Best RMSE/R²)" },
        { label: "Linear Regression (Baseline)", col1: "RMSE: 24,032", col2: "MAE: 15,071 (Best MAE)", col3: "R²: 0.874" },
        { label: "LSTM Neural Network", col1: "RMSE: 31,426", col2: "MAE: 22,116", col3: "R²: 0.785" }
      ],
      interpretation: "Demonstrates that complex sequence architectures like LSTM do not automatically outperform linear or shallow dense models on medium-length univariate daily series."
    },
    businessInsights: [
      "Demonstrated finding: Always benchmark simple linear lag baselines alongside deep learning—Linear Regression achieved 99.9% of ANN's R² with zero training instability.",
      "Possible application: Healthcare capacity teams can pair lightweight lag regressions with external mobility/positivity regressors or Prophet."
    ],
    visuals: [
      { src: "assets/projects/covid19-time-series-forecasting/outputs_covid19_model_predictions.png", caption: "Actual vs Predicted Daily Cases (LR, ANN, LSTM)" },
      { src: "assets/projects/covid19-time-series-forecasting/outputs_ann_loss_curve.png", caption: "ANN Training vs Validation Loss Curve" },
      { src: "assets/projects/covid19-time-series-forecasting/outputs_lstm_loss_curve.png", caption: "LSTM Training vs Validation Loss Curve" }
    ],
    challenges: [
      "Limited to a single country (US) and univariate lagged counts through May 2021 without vaccination or variant covariates.",
      "Out-of-sample wave amplitude shifts challenge MinMax-scaled neural models."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/covid19-time-series-forecasting", type: "github" },
      { label: "Comparison CSV", url: "https://github.com/Rutuja1423/covid19-time-series-forecasting/blob/main/outputs/model_comparison_results.csv", type: "doc" }
    ]
  },
  {
    slug: "imdb-sentiment-analysis-ml",
    repoName: "imdb-sentiment-analysis-ml",
    title: "IMDb Movie Review Sentiment Analysis (NLP & ML)",
    featuredOrder: 18,
    updatedAt: "2026-10-01",
    primaryCategory: "NLP",
    categories: ["NLP", "Machine Learning"],
    dataBadge: "Public IMDb Reviews Dataset",
    summary: "End-to-end NLP sentiment pipeline using HTML stripping, WordNet lemmatization, unigram/bigram TF-IDF (5,000 features), and SVM (~93.4% accuracy) vs LR, NB, and RF.",
    thumbnail: "assets/projects/imdb-sentiment-analysis-ml/Images_Figure_4.png",
    thumbnailAlt: "IMDb Sentiment Analysis Model Comparison bar chart showing SVM achieving ~93.4% accuracy",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Python script & Jupyter notebook (`sentimental_analysis.py`); no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/imdb-sentiment-analysis-ml",
    tools: ["Python", "Pandas", "NumPy", "NLTK", "WordCloud", "Scikit-learn (TF-IDF, LinearSVC, GridSearchCV)", "Matplotlib", "Seaborn"],
    overview: "Binary sentiment classification pipeline on IMDb movie reviews converting numerical review ratings into sentiment targets, cleaning HTML/non-alpha text, extracting 5,000 unigram+bigram TF-IDF features, and benchmarking 4 classifiers.",
    problemStatement: [
      "High volumes of user movie reviews make manual sentiment auditing impractical; platforms need automated classifiers that separate positive from negative feedback reliably."
    ],
    objectives: {
      goals: [
        "Engineer binary sentiment labels from ratings (≥ 7 Positive, ≤ 4 Negative; excluding 5–6 neutral).",
        "Clean HTML tags, normalize/lemmatize text, and extract 5,000 TF-IDF features (`ngram_range=(1,2)`).",
        "Compare Logistic Regression, Multinomial Naive Bayes, Linear SVM, and Random Forest with 5-fold GridSearchCV tuning."
      ],
      expectedOutput: "Word clouds for positive/negative reviews, model comparison chart, confusion matrix, and custom review predictor.",
      intendedUsers: "Media analytics teams and NLP learners."
    },
    dataset: {
      source: "IMDb Movie Reviews (`Data/imdb_reviews.csv`)",
      recordsAndFeatures: "Binary-filtered IMDb reviews (test split contains 867 reviews per confusion matrix: TN=25, FP=55, FN=4, TP=783, indicating ~4,335 filtered reviews total with 80/20 split).",
      structure: "Raw review text and numerical `review_rating` mapped to binary `sentiment` (1=Positive, 0=Negative).",
      collectionPeriod: "Not specified in the repository documentation",
      authenticity: "Public IMDb movie review dataset"
    },
    dataCleaning: [
      "Dropped rows with missing `review_rating` and excluded ambiguous neutral ratings (5–6).",
      "Removed HTML tags (`<.*?>`), non-alphabetic characters, lowercased text, removed NLTK English stopwords, and lemmatized via `WordNetLemmatizer`."
    ],
    eda: [
      "Generated Positive and Negative review word clouds to inspect discriminative vocabulary.",
      "Diagnosed severe class skew in the test set (787 Positive vs 80 Negative reviews)."
    ],
    methodology: [
      "80/20 stratified train-test split (`random_state=42`).",
      "TF-IDF vectorization (`max_features=5000`, `ngram_range=(1, 2)`).",
      "Trained `LogisticRegression`, `MultinomialNB`, `LinearSVC`, and `RandomForestClassifier(n_estimators=200)` plus 5-fold `GridSearchCV` on Logistic Regression."
    ],
    results: {
      summary: "Linear SVM achieved the highest accuracy (~93.4%) and F1-score (~0.96), outperforming Logistic Regression (~90.9%), Multinomial Naive Bayes (~90.8%), and Random Forest (~90.8%).",
      metricsTable: [
        { label: "Linear SVM (LinearSVC)", col1: "~93.4% Accuracy", col2: "~0.96 F1-Score", col3: "Best sparse TF-IDF separator" },
        { label: "Logistic Regression", col1: "~90.9% Accuracy", col2: "~0.95 F1-Score", col3: "Tuned via 5-fold GridSearchCV" },
        { label: "Multinomial Naive Bayes", col1: "~90.8% Accuracy", col2: "~0.95 F1-Score", col3: "Fast probabilistic baseline" },
        { label: "Random Forest (200 trees)", col1: "~90.8% Accuracy", col2: "~0.95 F1-Score", col3: "Slower on high-dim sparse text" }
      ],
      interpretation: "Linear classifiers excel on 5,000-dim sparse TF-IDF matrices, though the tuned LR confusion matrix exposed majority-class bias (Positive TP=783 vs Negative recall=0.31, TN=25, FP=55)."
    },
    businessInsights: [
      "Demonstrated finding: High overall accuracy (~93%) can mask low minority-class recall (0.31) under class imbalance.",
      "Possible application: Applying `class_weight='balanced'` or SMOTE before deployment is essential when catching negative customer reviews is critical."
    ],
    visuals: [
      { src: "assets/projects/imdb-sentiment-analysis-ml/Images_Figure_4.png", caption: "Model Accuracy Comparison (SVM, LR, NB, RF)" },
      { src: "assets/projects/imdb-sentiment-analysis-ml/Images_Figure_3.png", caption: "Confusion Matrix — Tuned Logistic Regression" },
      { src: "assets/projects/imdb-sentiment-analysis-ml/Images_Figure_1.png", caption: "Word Cloud — Positive Reviews" },
      { src: "assets/projects/imdb-sentiment-analysis-ml/Images_Figure_2.png", caption: "Word Cloud — Negative Reviews" }
    ],
    challenges: [
      "Strong positive-class skew lowered negative-class recall (0.31) in the tuned Logistic Regression matrix.",
      "Binary label framing drops neutral 5–6 star reviews."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/imdb-sentiment-analysis-ml", type: "github" },
      { label: "Notebook", url: "https://github.com/Rutuja1423/imdb-sentiment-analysis-ml/blob/main/sentimental_analysis.ipynb", type: "doc" }
    ]
  },
  {
    slug: "sentiment-analysis-customer-service-tweets",
    repoName: "sentiment_analysis_customer_service_tweets",
    title: "Sentiment Analysis of Customer Service Tweets",
    featuredOrder: 19,
    updatedAt: "2026-10-01",
    primaryCategory: "NLP",
    categories: ["NLP", "Machine Learning", "Business Analytics"],
    dataBadge: "Public Twitter Support Data",
    summary: "3-class NLP pipeline on 1,372 customer support tweets using WordNet negation handling, VADER labeling, TF-IDF, and RandomizedSearchCV-tuned XGBoost (75.73% accuracy).",
    thumbnail: "assets/projects/sentiment_analysis_customer_service_tweets/notebook_chart_1.png",
    thumbnailAlt: "Sentiment distribution bar chart across Twitter customer service texts (Positive, Neutral, Negative)",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Jupyter Notebook (`Sentimental_Analysis_CST.ipynb`) containing embedded charts and tuned model outputs; no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/sentiment_analysis_customer_service_tweets",
    tools: ["Python", "Pandas", "NumPy", "NLTK (VADER, WordNet)", "Scikit-learn (TF-IDF, Logistic Regression, MNB)", "XGBoost", "WordCloud", "Matplotlib"],
    overview: "Classifies 1,372 customer-service Twitter interactions across brands such as AmazonHelp, ChipotleTweets, Delta, AppleSupport, and AdobeCare into positive, neutral, and negative sentiments using custom WordNet antonym negation replacement, VADER lexicon labeling, TF-IDF, and tuned ML models.",
    problemStatement: [
      "Support teams handle thousands of public tweets daily and need automated sentiment triage to separate complaints directed at support handles from routine inquiries and polite agent replies."
    ],
    objectives: {
      goals: [
        "Build a tweet preprocessing pipeline featuring WordNet antonym negation handling (e.g., `isn't happy` -> `is unhappy`), `@mention`/URL/number removal, and Porter stemming.",
        "Assign 3-class sentiment labels via VADER compound scores (`>=0.05`, `<= -0.05`, neutral).",
        "Train and hyperparameter-tune XGBoost, Logistic Regression, and Multinomial Naive Bayes on TF-IDF vectors."
      ],
      expectedOutput: "3-class sentiment benchmark, brand-level inbound vs outbound sentiment distributions, and word clouds.",
      intendedUsers: "Customer experience (CX) analytics and social support operations teams."
    },
    dataset: {
      source: "Customer Support on Twitter subset (`twitterv3.csv`)",
      recordsAndFeatures: "1,372 tweets across 7 columns (`tweet_id`, `author_id`, `inbound`, `created_at`, `text`, `response_tweet_id`, `in_response_to_tweet_id`); 77,937 total characters/words combined.",
      structure: "Inbound customer tweets and outbound support responses across top brands (`AmazonHelp` 61, `ChipotleTweets` 57, `Delta` 50, `AppleSupport` 48, `AdobeCare` 23).",
      collectionPeriod: "October 2017 tweet timestamps",
      authenticity: "Public Twitter customer support dataset"
    },
    dataCleaning: [
      "Lowercased tweets and applied custom WordNet antonym substitution for negations (`not`, `n't`).",
      "Removed punctuation, English stopwords, `@mentions`, URLs, and numeric digits; tokenized with `RegexpTokenizer` and applied `PorterStemmer`."
    ],
    eda: [
      "Compared overall sentiment distribution against inbound tweets addressed *to* brands vs outbound tweets posted *by* support handles (`AmazonHelp`, `ChipotleTweets`).",
      "Generated word clouds across all, positive, and negative tweets (filtering brand handles as custom stopwords)."
    ],
    methodology: [
      "Stratified 70/30 train-test split (`random_state=21`) with `TfidfVectorizer(max_features=5000, stop_words='english')`.",
      "Leak-free `Pipeline` + `RandomizedSearchCV` tuning for XGBoost (25 candidates × 5 folds = 125 fits) and Logistic Regression (15 candidates × 3 folds = 45 fits), plus Multinomial Naive Bayes."
    ],
    results: {
      summary: "Hyperparameter-tuned XGBoost achieved the top accuracy of 75.73% (up from 68.93% untuned baseline), outperforming Logistic Regression (71.12%) and Multinomial Naive Bayes (62.62%).",
      metricsTable: [
        { label: "XGBoost (RandomizedSearchCV Tuned)", col1: "75.73% Accuracy", col2: "125 CV fits (5-fold)", col3: "+6.80 pts over baseline XGB" },
        { label: "Logistic Regression (Default & Tuned)", col1: "71.12% Accuracy", col2: "45 CV fits (3-fold)", col3: "Strong linear baseline" },
        { label: "XGBoost (Untuned Baseline)", col1: "68.93% Accuracy", col2: "max_depth=5, 1000 trees", col3: "Baseline tree fit" },
        { label: "Multinomial Naive Bayes", col1: "62.62% Accuracy", col2: "TF-IDF features", col3: "3-class probabilistic baseline" }
      ],
      interpretation: "Inbound tweets directed at `AmazonHelp` carried notably higher negative sentiment than outbound `AmazonHelp` responses (which were overwhelmingly positive/supportive), while `Chipotle` inbound tweets were predominantly neutral inquiries."
    },
    businessInsights: [
      "Demonstrated finding: Separating inbound customer tweets from outbound brand replies reveals true complaint rates that aggregate brand mentions obscure.",
      "Possible application: Route high-negative inbound tweets directly to priority support queues."
    ],
    visuals: [
      { src: "assets/projects/sentiment_analysis_customer_service_tweets/notebook_chart_1.png", caption: "Overall Sentiment Distribution Across Tweets" },
      { src: "assets/projects/sentiment_analysis_customer_service_tweets/notebook_chart_2.png", caption: "Inbound Tweets Addressed to AmazonHelp" },
      { src: "assets/projects/sentiment_analysis_customer_service_tweets/notebook_chart_3.png", caption: "Outbound Tweets by AmazonHelp" },
      { src: "assets/projects/sentiment_analysis_customer_service_tweets/notebook_chart_4.png", caption: "Inbound Tweets Addressed to ChipotleTweets" },
      { src: "assets/projects/sentiment_analysis_customer_service_tweets/notebook_chart_5.png", caption: "Outbound Tweets by ChipotleTweets" },
      { src: "assets/projects/sentiment_analysis_customer_service_tweets/notebook_chart_6.png", caption: "Word Cloud — All Customer Service Tweets" },
      { src: "assets/projects/sentiment_analysis_customer_service_tweets/notebook_chart_7.png", caption: "Word Cloud — Positive Tweets" },
      { src: "assets/projects/sentiment_analysis_customer_service_tweets/notebook_chart_8.png", caption: "Word Cloud — Negative Tweets" }
    ],
    challenges: [
      "Ground-truth labels were pseudo-generated via VADER lexicon rules on stemmed text rather than human annotation.",
      "Relatively small 1,372-tweet sample limits generalization across slang and sarcasm."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/sentiment_analysis_customer_service_tweets", type: "github" },
      { label: "Jupyter Notebook", url: "https://github.com/Rutuja1423/sentiment_analysis_customer_service_tweets/blob/main/Sentimental_Analysis_CST.ipynb", type: "doc" }
    ]
  },
  {
    slug: "ba-customer-booking-prediction",
    repoName: "BA_Customer_Booking_Prediction",
    title: "BA Customer Booking Prediction",
    featuredOrder: 20,
    updatedAt: "2026-10-01",
    primaryCategory: "Machine Learning",
    categories: ["Machine Learning", "Business Analytics", "Data Analytics"],
    dataBadge: "Public Airline Booking Data",
    summary: "Predicts airline flight booking completion across ~50,000 British Airways records using balanced Random Forest (85% accuracy, 0.79 ROC-AUC), surfacing purchase lead time as key driver.",
    thumbnail: "assets/projects/BA_Customer_Booking_Prediction/Image_ROC_Curve.png",
    thumbnailAlt: "ROC Curve for BA Customer Booking Random Forest Classifier (AUC = 0.79)",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Jupyter Notebook and Python pipeline (`BA_Customer_Booking_Prediction.ipynb`); no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/BA_Customer_Booking_Prediction",
    tools: ["Python", "Pandas", "NumPy", "Scikit-learn (Random Forest)", "Matplotlib"],
    overview: "Identifies which customer journey attributes drive flight booking completion on ~50,000 British Airways customer booking attempts using feature encoding, a 200-tree class-weighted Random Forest, and 5-fold cross-validation.",
    problemStatement: [
      "A large majority (~85%) of airline customers who initiate booking searches do not complete a ticket purchase, causing revenue leakage.",
      "Understanding what separates actual buyers from browsers enables targeted retention and conversion nudges."
    ],
    objectives: {
      goals: [
        "Encode travel-timing and route features across ~50,000 booking records.",
        "Train a class-weighted Random Forest classifier to predict `booking_complete`.",
        "Evaluate discrimination (ROC-AUC) alongside minority-class recall under 85:15 imbalance."
      ],
      expectedOutput: "Confusion matrix, ROC curve, feature importance ranking, and imbalance improvement roadmap.",
      intendedUsers: "Airline revenue management and digital conversion teams."
    },
    dataset: {
      source: "British Airways Customer Booking Data (`Data/customer_booking.csv`)",
      recordsAndFeatures: "~50,000 customer booking attempts across 14 columns (`purchase_lead`, `length_of_stay`, `flight_hour`, `flight_day`, `route`, `booking_origin`, `sales_channel`, `trip_type`, target `booking_complete`).",
      structure: "85% non-completed (0) vs 15% completed (1) binary classification.",
      collectionPeriod: "Not specified in the repository documentation",
      authenticity: "Public airline customer booking dataset"
    },
    dataCleaning: [
      "Verified zero missing values in the dataset.",
      "Mapped categorical `flight_day` names to numeric values and one-hot encoded `sales_channel`, `trip_type`, `booking_origin`, and `route`."
    ],
    eda: [
      "Identified severe ~85%/15% target imbalance.",
      "Ranked feature importances, finding `purchase_lead` as the strongest predictor followed by `length_of_stay` and `flight_day`."
    ],
    methodology: [
      "Stratified 80/20 train-test split.",
      "Trained `RandomForestClassifier(n_estimators=200, class_weight='balanced')` validated with 5-fold cross-validation."
    ],
    results: {
      summary: "Achieved 85% overall accuracy and 0.79 ROC-AUC; however, recall on actual completed bookings remained low (0.12, precision 0.53, F1 0.20) due to the 85:15 imbalance.",
      metricsTable: [
        { label: "Overall Accuracy", col1: "85%", col2: "ROC-AUC: 0.79", col3: "5-Fold CV validated" },
        { label: "Completed Bookings (Class 1)", col1: "Precision: 0.53", col2: "Recall: 0.12", col3: "F1-Score: 0.20" }
      ],
      interpretation: "Overall accuracy reflects majority-class dominance; meaningful buyer identification requires threshold tuning, SMOTE/ADASYN resampling, or XGBoost/LightGBM."
    },
    businessInsights: [
      "Demonstrated finding: Advance booking lead time (`purchase_lead`) and trip duration drive completion more than optional add-ons.",
      "Possible application: Tailor booking incentives differently for early planners vs last-minute browsers once minority recall is boosted via threshold tuning."
    ],
    visuals: [
      { src: "assets/projects/BA_Customer_Booking_Prediction/Image_ROC_Curve.png", caption: "ROC Curve (AUC = 0.79)" },
      { src: "assets/projects/BA_Customer_Booking_Prediction/Image_Confusion_Matrix.png", caption: "Confusion Matrix Highlighting Class Imbalance" },
      { src: "assets/projects/BA_Customer_Booking_Prediction/Image_Figure_1.png", caption: "Feature Importance / Diagnostic Figure" }
    ],
    challenges: [
      "Low positive-class recall (12%) despite `class_weight='balanced'` without resampling or probability threshold tuning.",
      "Does not include external fare competition or seasonal promotion covariates."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/BA_Customer_Booking_Prediction", type: "github" },
      { label: "Notebook", url: "https://github.com/Rutuja1423/BA_Customer_Booking_Prediction/blob/main/BA_Customer_Booking_Prediction.ipynb", type: "doc" }
    ]
  },
  {
    slug: "time-series-forecasting-prophet",
    repoName: "time-series-forecasting-prophet",
    title: "Regional Power Usage Time Series Forecasting (Prophet)",
    featuredOrder: 21,
    updatedAt: "2026-10-01",
    primaryCategory: "Forecasting",
    categories: ["Forecasting", "Data Analytics", "Statistics"],
    dataBadge: "Public Indian Power Usage Data",
    summary: "Forecasts daily electricity usage across 16,599 state-level records (2019–2020) using Facebook Prophet with custom daily + Fourier-order-70 yearly seasonalities and Plotly.",
    thumbnail: "assets/projects/time-series-forecasting-prophet/Images_Fig_3.png",
    thumbnailAlt: "Prophet Power Consumption Forecast with Uncertainty Intervals and Actual Usage Values",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Python forecasting script (`time_series_ana.py`); no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/time-series-forecasting-prophet",
    tools: ["Python", "Pandas", "Prophet", "Plotly", "Matplotlib", "Scikit-learn (MAE)"],
    overview: "Analyzes regional electricity usage across Indian states from 2019–2020, aggregates records into a daily series (498 dates), fits baseline and Fourier-enhanced Prophet models, and generates 365-day projections with uncertainty bands.",
    problemStatement: [
      "Energy utilities require reliable demand forecasts that capture multi-scale seasonality and uncertainty intervals to plan grid load and resource allocation."
    ],
    objectives: {
      goals: [
        "Aggregate state-level power usage records into a clean daily (`ds`, `y`) time series.",
        "Evaluate Prophet on a 365-day holdout split and inspect trend, weekly, and yearly components.",
        "Enhance seasonal flexibility via `daily_seasonality=True` and custom yearly seasonality (`fourier_order=70`)."
      ],
      expectedOutput: "Interactive Plotly forecast visuals, Prophet component plots, and MAE accuracy checks.",
      intendedUsers: "Energy demand planners and time-series analysts."
    },
    dataset: {
      source: "Indian State Power Consumption CSV (`Data/long_data_.csv`)",
      recordsAndFeatures: "16,599 state-level rows (6 columns: `States`, `Regions`, `latitude`, `longitude`, `Dates`, `Usage`), aggregated by mean daily usage into 498 daily timestamps.",
      structure: "Daily regional power consumption readings formatted into Prophet `ds` (datetime) and `y` (mean Usage).",
      collectionPeriod: "January 2019 – December 2020",
      authenticity: "Public regional electricity usage dataset"
    },
    dataCleaning: [
      "Parsed `Dates` with `dayfirst=True`.",
      "Aggregated state-level rows via `groupby('Dates').mean()` and renamed columns to Prophet's `ds` and `y` schema."
    ],
    eda: [
      "Plotted raw daily consumption trends via Plotly Express to verify recurring seasonal dips and surges."
    ],
    methodology: [
      "Split historical data vs final 365 days for validation (`train = df.iloc[:-365]`, `test = df.iloc[-365:]`).",
      "Trained baseline `Prophet()` and tuned `Prophet(daily_seasonality=True).add_seasonality(name='yearly', period=365, fourier_order=70)`.",
      "Evaluated Mean Absolute Error (MAE) and plotted forecast uncertainty intervals (`yhat_lower`, `yhat_upper`)."
    ],
    results: {
      summary: "Prophet decomposed trend, weekly, and yearly consumption cycles, with the Fourier-order-70 enhanced seasonal model delivering smoother, lower-MAE fits in script evaluation (exact numeric MAE values were printed dynamically at runtime and are not persisted in the repo README).",
      metricsTable: [
        { label: "Dataset Scope", col1: "16,599 raw rows", col2: "498 daily mean points", col3: "365-day forecast horizon" },
        { label: "Enhanced Model", col1: "daily_seasonality=True", col2: "yearly fourier_order=70", col3: "Evaluated via MAE & Plotly traces" }
      ],
      interpretation: "High Fourier order allows Prophet to follow sharper seasonal transitions in electricity demand; exact printed MAE values require executing `time_series_ana.py` locally."
    },
    businessInsights: [
      "Demonstrated finding: Custom yearly Fourier seasonalities improve seasonal alignment over default Prophet settings on daily grid usage.",
      "Possible application: Utilities can run per-region Prophet forecasts (`NR`, `WR`, `SR`, `ER`, `NER`) rather than national averages for localized load balancing."
    ],
    visuals: [
      { src: "assets/projects/time-series-forecasting-prophet/Images_Fig_3.png", caption: "Prophet Forecast with Upper & Lower Uncertainty Intervals" },
      { src: "assets/projects/time-series-forecasting-prophet/Images_FIg_2.png", caption: "Prophet Trend, Weekly & Yearly Components" },
      { src: "assets/projects/time-series-forecasting-prophet/Images_Fig_1.png", caption: "Historical Power Usage Time Series" },
      { src: "assets/projects/time-series-forecasting-prophet/Images_Fig_4.png", caption: "Actual vs Baseline Predicted Usage" },
      { src: "assets/projects/time-series-forecasting-prophet/Images_Fig_5.png", caption: "Actual vs Enhanced Seasonal Prophet Prediction" }
    ],
    challenges: [
      "Script evaluates MAE on in-sample `df['y']` slice (`[:498]`) after refitting on full data and has a hardcoded local CSV path (`C:\\Projects\\...`).",
      "Exact numeric MAE outputs are not persisted in the repository README."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/time-series-forecasting-prophet", type: "github" },
      { label: "Forecasting Script", url: "https://github.com/Rutuja1423/time-series-forecasting-prophet/blob/main/time_series_ana.py", type: "doc" }
    ]
  },
  {
    slug: "regularized-regression-mtcars",
    repoName: "regularized-regression-mtcars",
    title: "Regularized Regression Analysis (OLS, Ridge & Lasso on mtcars)",
    featuredOrder: 22,
    updatedAt: "2026-10-30",
    primaryCategory: "Statistics",
    categories: ["Statistics", "Machine Learning"],
    dataBadge: "Classic R Benchmark Dataset",
    summary: "Compares OLS, 5-fold RidgeCV (Test R²=0.8181, MSE=7.27), and LassoCV (alpha=0.8918, eliminating 7/10 features) on mtcars fuel efficiency under multicollinearity.",
    thumbnail: "assets/projects/regularized-regression-mtcars/Images_Figure_1.png",
    thumbnailAlt: "Correlation Heatmap of mtcars dataset highlighting multicollinearity among weight, displacement, and cylinders",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Python statistical modeling script (`regression_model_comparison.py`); no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/regularized-regression-mtcars",
    tools: ["Python", "Pandas", "NumPy", "Statsmodels", "Scikit-learn (RidgeCV, LassoCV, StandardScaler)", "Seaborn", "Matplotlib"],
    overview: "Demonstrates how L2 (Ridge) and L1 (Lasso) regularization resolve severe predictor multicollinearity on the classic `mtcars` fuel-efficiency (`mpg`) dataset compared to unregularized Ordinary Least Squares.",
    problemStatement: [
      "Engine displacement, cylinders, horsepower, and vehicle weight are strongly collinear (`r ≈ 0.90` between `cyl` and `disp`), inflating OLS coefficient variance and degrading out-of-sample generalization."
    ],
    objectives: {
      goals: [
        "Diagnose multicollinearity in `mtcars` via correlation heatmaps.",
        "Standardize predictors and compare OLS, 5-fold `RidgeCV`, and 5-fold `LassoCV` on an 80/20 test split.",
        "Inspect coefficient shrinkage and automatic feature elimination under Lasso."
      ],
      expectedOutput: "Test R² / MSE comparison, Lasso coefficient sparsity chart, and multicollinearity heatmap.",
      intendedUsers: "Statistics students and data analysts evaluating linear model regularization."
    },
    dataset: {
      source: "R `datasets::mtcars` loaded via `statsmodels.api.datasets.get_rdataset`",
      recordsAndFeatures: "32 vehicle models × 11 variables (10 predictors: `cyl`, `disp`, `hp`, `drat`, `wt`, `qsec`, `vs`, `am`, `gear`, `carb`; target: `mpg`).",
      structure: "Clean numeric tabular dataset with zero missing values.",
      collectionPeriod: "Classic 1974 Motor Trend dataset",
      authenticity: "Public R benchmark dataset"
    },
    dataCleaning: [
      "Verified 0 missing values via `df.isnull().sum()`.",
      "Split 80/20 (`random_state=42`) and applied `StandardScaler` fit strictly on training data before fitting OLS, Ridge, and Lasso."
    ],
    eda: [
      "Correlation heatmap confirmed `mpg` negatively correlates with `wt` (-0.87), `disp` (-0.85), and `cyl` (-0.85), while `cyl` × `disp` correlate at ~0.90."
    ],
    methodology: [
      "OLS via `statsmodels.api.OLS` with constant.",
      "5-fold `RidgeCV` searching 100 log-spaced alphas (`10^-4` to `10^4`).",
      "5-fold `LassoCV` (`max_iter=10000`) for joint regularization and sparse feature selection."
    ],
    results: {
      summary: "Ridge Regression achieved the highest Test R² (0.8181) and lowest Test MSE (7.27) vs OLS (R² 0.7466, MSE 10.13) and Lasso (R² 0.7770, MSE 8.91). Lasso (optimal α = 0.8918) shrunk 7 of 10 predictors to zero, retaining `wt` (-2.49), `cyl` (-1.57), and `hp` (-0.64).",
      metricsTable: [
        { label: "Ridge Regression (L2)", col1: "Test R²: 0.8181", col2: "Test MSE: 7.27", col3: "Best predictive stability" },
        { label: "Lasso Regression (L1)", col1: "Test R²: 0.7770", col2: "Test MSE: 8.91", col3: "α=0.8918; 7/10 features zeroed" },
        { label: "OLS (Unregularized)", col1: "Test R²: 0.7466", col2: "Test MSE: 10.13", col3: "Inflated collinear coefficients" }
      ],
      interpretation: "While OLS assigned an inflated +2.16 coefficient to `disp`, Ridge stabilized all weights (`wt` shrunk from -4.65 to -0.97) for top accuracy, and Lasso isolated the 3 core physical drivers (`wt`, `cyl`, `hp`)."
    },
    businessInsights: [
      "Demonstrated finding: Vehicle weight (`wt`) is the single strongest negative driver of fuel efficiency once collinearity is controlled.",
      "Possible application: Use Ridge when all correlated features are needed for prediction accuracy, and Lasso when an interpretable, minimal feature set is preferred."
    ],
    visuals: [
      { src: "assets/projects/regularized-regression-mtcars/Images_Figure_1.png", caption: "Correlation Heatmap — mtcars Multicollinearity" },
      { src: "assets/projects/regularized-regression-mtcars/Images_Figure_2.png", caption: "Lasso Feature Importance Coefficients" },
      { src: "assets/projects/regularized-regression-mtcars/Images_Figure_3.png", caption: "Model Comparison — Test R²" },
      { src: "assets/projects/regularized-regression-mtcars/Images_Figure_4.png", caption: "Model Comparison — Test MSE" }
    ],
    challenges: [
      "Very small sample size (`n = 32`, ~7 test cars in 80/20 split) means test metrics are sensitive to split seed.",
      "Note: GitHub repo description mentions Auto MPG while the code and README explicitly load `mtcars`."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/regularized-regression-mtcars", type: "github" },
      { label: "Python Script", url: "https://github.com/Rutuja1423/regularized-regression-mtcars/blob/main/regression_model_comparison.py", type: "doc" }
    ]
  },
  {
    slug: "sql-sales-project",
    repoName: "SQL_Sales_Project",
    title: "SQL Sales Data Analysis (SQL Server / T-SQL)",
    featuredOrder: 23,
    updatedAt: "2026-04-04",
    primaryCategory: "SQL",
    categories: ["SQL", "Business Analytics", "Data Analytics"],
    dataBadge: "M.Sc. Statistics Relational Demo",
    summary: "T-SQL Server project designing a normalized 3-table sales database (`Customers`, `Products`, `Orders`) with `RANK() OVER` windowing, views, stored procedures, and indexes.",
    thumbnail: "assets/projects/SQL_Sales_Project/schema_preview.svg",
    thumbnailAlt: "SQL Server Relational Database Schema showing Customers, Products, Orders, Views, Stored Procedures, and Indexes",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "T-SQL script (`SQL_Sales_Project.sql`) and PDF report (`Sales Performance & Business Insights using SQL Server.pdf`); no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/SQL_Sales_Project",
    tools: ["SQL Server (T-SQL)", "SSMS", "Relational Schema Design", "Window Functions", "Views", "Stored Procedures", "Indexing"],
    overview: "M.Sc. Statistics SQL Server project implementing a normalized relational sales database (`sales_analysis_db`) from scratch—complete with DDL constraints, sample transaction data, KPI aggregations, window functions, data-quality checks, reusable views, parameterized stored procedures, and query performance indexes.",
    problemStatement: [
      "Businesses need structured relational databases and reusable SQL abstractions (views and stored procedures) to monitor revenue, customer concentration, state-level performance, and discount-driven margin erosion."
    ],
    objectives: {
      goals: [
        "Design a normalized 3-table schema (`Customers`, `Products`, `Orders`) with primary and foreign key constraints.",
        "Write analytical queries for KPIs, monthly trends, product ranking (`RANK() OVER`), and customer revenue share (`SUM() OVER()`).",
        "Create production database objects (`vw_sales_summary`, `sp_sales_by_state`, `sp_top_customers @TopN`) and B-tree indexes."
      ],
      expectedOutput: "Executable T-SQL script (`SQL_Sales_Project.sql`) and executive summary PDF.",
      intendedUsers: "Database analysts and business intelligence teams working in SQL Server / SSMS."
    },
    dataset: {
      source: "Curated relational sample inserted in `SQL_Sales_Project.sql` (`sales_analysis_db`)",
      recordsAndFeatures: "3 tables: 5 Customers (Mumbai, Punjab, Delhi), 5 Products (Technology, Furniture, Office Supplies), and 5 Orders (Jan–Mar 2024; sales ₹500–₹55,000, discounts 0%–20%, profits -₹2,000 to ₹8,000).",
      structure: "`Customers` (PK `customer_id`), `Products` (PK `product_id`), and `Orders` (PK `order_id`, FKs to customer & product).",
      collectionPeriod: "Jan – Mar 2024 sample transactions",
      authenticity: "Simulated / instructional sample dataset for T-SQL database design & querying"
    },
    dataCleaning: [
      "Implemented safe idempotent reset (`DROP TABLE IF EXISTS`) and foreign-key referential integrity.",
      "Added SQL audit queries checking for NULL `sales`/`profit`, negative-profit orders (`profit < 0`), excessive discounts (`discount > 0.15 AND profit < 0`), and orphan customer keys via `LEFT JOIN ... WHERE c.customer_id IS NULL`."
    ],
    eda: [
      "Computed overall Total Sales, Total Profit, Total Orders, Average Order Value, Total Quantity, and Profit Margin %.",
      "Analyzed revenue and profit breakdowns by product category, customer, state, month, and discount tier."
    ],
    methodology: [
      "Window Analytics: `RANK() OVER (ORDER BY SUM(o.sales) DESC)` for product rankings and `SUM(o.sales) * 100.0 / SUM(SUM(o.sales)) OVER ()` for customer share %.",
      "Database Engineering: Created `vw_sales_summary` view, `sp_sales_by_state` & `sp_top_customers` stored procedures, and 3 indexes (`idx_orders_customer_id`, `idx_orders_product_id`, `idx_orders_order_date`)."
    ],
    results: {
      summary: "In the sample database (total sales ₹105,500 across 5 orders, net profit ₹9,700), the Technology category generated the highest sales share (Laptop ₹55,000, Smartphone ₹30,000, Printer ₹8,000), while a 20% discount order on Smartphones produced a -₹2,000 profit loss.",
      metricsTable: [
        { label: "Schema & Integrity", col1: "3 Relational Tables", col2: "PK + FK Constraints", col3: "Orphan & NULL audit queries" },
        { label: "Window & Trend Queries", col1: "RANK() OVER", col2: "SUM() OVER () % Share", col3: "Monthly & Discount-Profitability" },
        { label: "Reusable SQL Objects", col1: "vw_sales_summary", col2: "2 Stored Procedures", col3: "3 Non-clustered Indexes" }
      ],
      interpretation: "Demonstrates complete T-SQL workflow competency—from schema normalization and windowing to indexed views and parameterized reporting procedures."
    },
    businessInsights: [
      "Demonstrated finding: Orders with discounts above 15% (`discount = 0.20`) turned negative-profit (-₹2,000) despite high top-line sales (₹30,000).",
      "Possible application: Parameterized stored procedures (`sp_top_customers`) and discount-threshold audit queries can power automated margin alerts in larger ERP/CRM warehouses."
    ],
    visuals: [
      { src: "assets/projects/SQL_Sales_Project/schema_preview.svg", caption: "Relational Schema & T-SQL Architecture (from SQL_Sales_Project.sql)" }
    ],
    challenges: [
      "Uses a small 5-order instructional sample dataset designed to showcase T-SQL syntax, stored procedures, and indexing patterns.",
      "No static query-result screenshots exist in the repo; ER/object diagram was generated directly from `SQL_Sales_Project.sql`."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/SQL_Sales_Project", type: "github" },
      { label: "T-SQL Script", url: "https://github.com/Rutuja1423/SQL_Sales_Project/blob/main/SQL_Sales_Project.sql", type: "doc" },
      { label: "Summary PDF", url: "https://github.com/Rutuja1423/SQL_Sales_Project/blob/main/Sales%20Performance%20%26%20Business%20Insights%20using%20SQL%20Server.pdf", type: "doc" }
    ]
  },
  {
    slug: "lemon-quality-classification-ml",
    repoName: "lemon_quality_classification_ml",
    title: "Lemon Quality Classification (Computer Vision & ML)",
    featuredOrder: 24,
    updatedAt: "2026-10-30",
    primaryCategory: "Computer Vision",
    categories: ["Computer Vision", "Machine Learning"],
    dataBadge: "Public Agricultural Image Data",
    summary: "Extracts Haralick GLCM texture features (`mahotas`) from Hiroshima lemon images and benchmarks 11 scaled scikit-learn classifiers across 4 quality tiers (`1,651` test images).",
    thumbnail: "assets/projects/lemon_quality_classification_ml/pipeline_preview.svg",
    thumbnailAlt: "Lemon Quality Classification pipeline showing Haralick GLCM texture extraction and 11 scikit-learn classifiers",
    thumbnailFit: "contain",
    liveUrl: null,
    liveNote: "Colab-exported Python script (`lemon_quality_classification.py`); no hosted web URL.",
    embedSupported: false,
    githubUrl: "https://github.com/Rutuja1423/lemon_quality_classification_ml",
    tools: ["Python", "Mahotas (Haralick Texture)", "Scikit-learn", "NumPy", "Pandas", "Matplotlib", "Seaborn"],
    overview: "Collaborative computer vision and machine learning project (`Sanman` & `Rutuja`) that converts raw lemon photographs into numerical Haralick Gray-Level Co-occurrence Matrix (GLCM) texture descriptors and benchmarks 11 classification algorithms across four agricultural quality grades.",
    problemStatement: [
      "Manual visual inspection of agricultural produce is slow and inconsistent. Automated texture-based image classification can help sort lemons by surface quality for fresh sale vs processing."
    ],
    objectives: {
      goals: [
        "Load and visually inspect Hiroshima lemon training and test image sets across 4 quality categories (`excellent`, `good`, `processed products`, `disqualified`).",
        "Extract rotation/texture Haralick features from grayscale images using `mahotas.features.haralick`.",
        "Benchmark 11 scikit-learn classifiers wrapped with `StandardScaler` pipelines and generate predictions (`results.csv`) on 1,651 unseen test images."
      ],
      expectedOutput: "Class distribution charts, confusion matrix, 11-classifier train/validation accuracy bar chart, and `results.csv` predictions.",
      intendedUsers: "Agricultural quality-control engineers and computer vision learners."
    },
    dataset: {
      source: "Hiroshima Lemon Image Dataset (`hiroshima-lemon.zip` via IBM Skills Network)",
      recordsAndFeatures: "Labeled `train_images` (split 70% train / 30% validation) and `1,651` unseen `test_images` classified into 4 quality grades (`0: excellent`, `1: good`, `2: processed products`, `3: disqualified`).",
      structure: "RGB lemon images paired with CSV image-ID and integer quality labels.",
      collectionPeriod: "Not specified in the repository documentation",
      authenticity: "Public agricultural computer vision dataset"
    },
    dataCleaning: [
      "Split labeled training images 70/30 (`train_test_split`, `shuffle=True`) and cast integer target labels.",
      "Converted RGB images to `uint8` grayscale (`mh.colors.rgb2grey`) and standardized extracted Haralick feature vectors inside `Pipeline([('preproc', StandardScaler()), ...])`."
    ],
    eda: [
      "Plotted full, training, and validation class count distributions to verify split balance across the 4 quality tiers.",
      "Displayed sample image grids for each quality class to verify surface smoothness, color consistency, and defect visibility."
    ],
    methodology: [
      "Feature Extraction: Extracted flattened Haralick texture features (`mh.features.haralick(im_grey).ravel()`).",
      "Classifier Benchmarking: Trained and compared 11 models — Logistic Regression, KNN (k=3), Linear SVM, RBF SVM, Gaussian Process (RBF), Decision Tree, Random Forest, MLP Neural Net, AdaBoost, Gaussian Naive Bayes, and QDA.",
      "Applied the trained Logistic Regression pipeline to classify all 1,651 unseen test images and export `results.csv`."
    ],
    results: {
      summary: "Pipeline executed end-to-end across training, 11-classifier validation comparison, visual spot-checks, and generation of `results.csv` for all 1,651 unseen test images. Note: exact per-classifier numerical accuracy scores were printed interactively in Colab and are not stored in the repository.",
      metricsTable: [
        { label: "Feature Representation", col1: "Haralick GLCM Texture", col2: "Grayscale uint8", col3: "StandardScaler Pipeline" },
        { label: "Models Benchmarked", col1: "11 Sklearn Classifiers", col2: "70/30 Train-Val Split", col3: "Confusion Matrix + Bar Chart" },
        { label: "Test Set Inference", col1: "1,651 Test Images", col2: "4 Quality Classes (0–3)", col3: "Exported to results.csv" }
      ],
      interpretation: "Per repository policy, exact accuracy percentages are omitted because Colab execution cell outputs are not saved in the `.py` script."
    },
    businessInsights: [
      "Demonstrated finding: Classical GLCM Haralick texture descriptors offer a lightweight, CPU-friendly alternative to heavy CNNs for surface-defect sorting.",
      "Possible application: Automated conveyor-belt produce grading systems combining texture features with color histograms or lightweight CNNs."
    ],
    visuals: [
      { src: "assets/projects/lemon_quality_classification_ml/pipeline_preview.svg", caption: "Computer Vision Haralick & 11-Classifier Pipeline (from lemon_quality_classification.py)" }
    ],
    challenges: [
      "No executed notebook outputs or PNG figures are saved in the repository, so exact per-model accuracy numbers are unavailable without re-running the Colab dataset download.",
      "Co-contributed project: Sanman (implementation, feature extraction, training) and Rutuja (preprocessing, visualization, documentation)."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Rutuja1423/lemon_quality_classification_ml", type: "github" },
      { label: "Python Script", url: "https://github.com/Rutuja1423/lemon_quality_classification_ml/blob/main/lemon_quality_classification.py", type: "doc" }
    ]
  }
];
