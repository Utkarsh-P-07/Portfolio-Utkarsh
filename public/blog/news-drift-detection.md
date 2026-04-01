# How I Built a News Drift Detection System

In modern data pipelines, models degrade over time as the statistical properties of the incoming data change. This phenomenon, known as **Data Drift** (or concept drift), is especially apparent in news media where topics evolve rapidly.

Here is an architectural overview of how I built an end-to-end system to capture, analyze, and visualize news drift using modern Python tooling.

## The Architecture Stack

- **Data Ingestion**: Simulated real-time streams using Kaggle historical data mixed with live News API feeds.
- **Backend**: FastAPI for robust asynchronous endpoint management.
- **Feature Engineering**: Transforming text corpora into embedded vectors using custom TF-IDF pipelines and a localized BERT model.
- **Drift Detection**: Utilizing KL Divergence and Population Stability Index (PSI) to measure the magnitude of shift between the reference set and current inference sets.
- **Frontend**: A Streamlit dashboard allowing operators to visually track topic drift alerts.

## Key Challenges

The most difficult part of the pipeline was orchestrating the ingestion of messy unstructured text. The raw data contained arbitrary encoding anomalies, missing delimiters, and truncated quote enclosures. 

I wrote a highly fault-tolerant parser that intelligently sniffs delimiters and aggressively falls back to regex-based line splitting when traditional CSV parsers fail:

```python
import csv
import re

def robust_parse(file_path):
    # Attempt strict parsing first
    try:
        return strict_parse(file_path)
    except csv.Error:
        # Fallback to regex-based line recovery for corrupted rows
        return regex_recovery(file_path)
```

## The Outcome

The final system successfully detects sudden shifts in news topics (e.g., comparing political cycles) with sub-second latency on the monitoring dashboard. It acts as an automated early warning system for the accompanying NLP classification models, preventing silent accuracy degradation in production.

Building this system solidified my understanding of MLOps principles and the vital importance of maintaining robust, observable data pipelines.
