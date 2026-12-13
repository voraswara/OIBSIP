# Task 2: Customer Segmentation Analysis (RFM + K-Means)

## Overview
Segmented an e-commerce customer base (`4,212` active customers from the UCI Online Retail dataset) into distinct behavioral groups using **RFM (Recency, Frequency, Monetary)** analysis and **K-Means Clustering** to enable targeted marketing strategies.

## Key Findings
* **Potential Loyalists (2,158 customers):** Largest segment with recent purchases (avg. `51.14` days recency) and moderate spend (`£652.31`).
* **At-Risk / Hibernating (990 customers):** Inactive for an average of `246.03` days with lower spend (`£439.39`).
* **Loyal Customers (843 customers):** Consistent buyers averaging `6.81` orders and `£2,567.47` total spend.
* **Champions (221 customers):** Highest-value VIP customers averaging `14.95` orders, `19.64` days recency, and `£6,815.18` spend.

## Visualizations Included
1. **Elbow Method for Optimal K** (`1_elbow_method.png`)
2. **Cluster Scatter Plots: Recency & Frequency vs. Monetary** (`2_cluster_scatter_plots.png`)
3. **Customer Count per Segment** (`3_customers_per_cluster.png`)
