# Task 3: Data Cleaning & Quality Audit

## Overview
Executed an end-to-end data cleaning and quality remediation pipeline on a messy `5,050`-row customer and transaction dataset, producing a validated, analysis-ready dataset (`cleaned_dataset.csv`).

## Data Cleaning Pipeline & Results
* **Duplicate Removal:** Identified and removed **50 exact duplicate rows** (`5,050` → `5,000` records).
* **Missing Value Imputation:** Resolved **113 missing values** across text, categorical, numeric, and date fields using median/mode imputation (`0` nulls remaining).
* **Data Type Correction:** Parsed currency-formatted strings (`$`) in `Purchase_Amount` to `float64` and converted mixed-format date strings in `Signup_Date` to `datetime64[ns]`.
* **Categorical & Text Standardisation:** Trimmed whitespace, applied Title Case, and unified `8` inconsistent Gender representations into `3` standard categories (`Male`, `Female`, `Other`) and `8` City variants into `5` standard cities.
* **Outlier Detection & Winsorization (IQR):** Replaced impossible age/negative monetary anomalies and capped **32 outliers** in `Annual_Income` (`[$13,549.33, $96,413.27]`) and **29 outliers** in `Purchase_Amount` (`[$33.90, $464.50]`).

## Deliverables Included
1. **Jupyter Notebook:** `Task3_Data_Cleaning.ipynb`
2. **Cleaned Dataset:** `cleaned_dataset.csv`
3. **Visualizations:** `1_data_cleaning_comparison.png`, `2_outlier_capping_boxplots.png`
4.
