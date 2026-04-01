# What is Data Drift in Machine Learning?

Machine learning models are not static monoliths. Once they are deployed into production, they immediately begin to decay. This decay isn't because the code breaks or the servers crash; it happens because the world the model operates in changes.

This phenomenon is broadly categorized under terms like concept drift and **Data Drift**.

## Defining Data Drift

Data drift occurs when the statistical properties of the input features (`X`) change over time, diverging from the baseline data the model was trained on. 

For example, imagine a fraud detection model trained in 2018. If purchasing behaviors radically change during a global event like a pandemic, the input data distribution no longer matches the training distribution. The model's baseline assumptions are violated, and performance drops silently.

## Types of Drift

1. **Covariate Shift (Data Drift):** The distribution of input variables `P(X)` changes, but the relationship between inputs and outputs `P(Y|X)` remains the same. (e.g., A demographic shift in an app's user base).
2. **Concept Drift:** The relationship between inputs and outputs `P(Y|X)` fundamentally changes. The definition of what you are predicting evolves. (e.g., What was considered a "spam" email in 2010 looks very different from "spam" in 2024).

## How to Detect It

You cannot simply use `accuracy` or `F1-score` to detect data drift, because in real-world scenarios, ground-truth labels `Y` are often delayed by weeks or months. You have to monitor the inputs themselves.

Common statistical tests include:
- **Kolmogorov-Smirnov (KS) Test**
- **Population Stability Index (PSI)**
- **Kullback-Leibler (KL) Divergence**

By setting alert thresholds using these metrics upon the live inference streams, MLOps teams can automatically trigger dataset curation and model retraining pipelines before the business impact of model decay is felt.
