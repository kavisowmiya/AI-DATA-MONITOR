# AI Data Quality Monitor

AI Data Quality Monitor is a simple AI-powered application that checks the quality of datasets and identifies common data problems. It helps users find errors quickly and understand whether their data is ready for analysis or machine learning.

## Features

* Upload CSV and Excel files
* Detect missing values
* Find duplicate records
* Check incorrect data types
* Detect invalid values
* Identify outliers and anomalies
* Calculate overall data quality score
* Provide data cleaning suggestions
* Display results using charts and graphs
* Generate data quality reports

## Technologies Used

* Python
* Pandas
* NumPy
* Scikit-learn
* Plotly
* Streamlit

## How It Works

```text
Upload Dataset
      ↓
Data Profiling
      ↓
Quality Checks
      ↓
Anomaly Detection
      ↓
Quality Score
      ↓
AI Recommendations
      ↓
Dashboard & Report
```

## Project Structure

```text
AI-Data-Quality-Monitor/
│
├── app.py
├── requirements.txt
├── README.md
├── datasets/
├── reports/
└── images/
```

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/AI-Data-Quality-Monitor.git
```

Move into the project folder:

```bash
cd AI-Data-Quality-Monitor
```

Install the required libraries:

```bash
pip install -r requirements.txt
```

Run the application:

```bash
streamlit run app.py
```

## Data Quality Checks

The system checks different aspects of data quality:

| Check          | Description                               |
| -------------- | ----------------------------------------- |
| Missing Values | Finds empty or null values                |
| Duplicates     | Identifies repeated records               |
| Data Types     | Checks whether columns have correct types |
| Invalid Values | Finds values outside expected ranges      |
| Outliers       | Detects unusual numerical values          |
| Consistency    | Checks data for inconsistent formats      |

## Data Quality Score

The application generates a score to represent the overall quality of the dataset.

* **90–100:** Excellent
* **75–89:** Good
* **50–74:** Needs Improvement
* **Below 50:** Poor

## Future Enhancements

* Real-time data monitoring
* Automatic data cleaning
* Email alerts
* Database monitoring
* Data drift detection
* AI chatbot for data quality analysis
* Cloud deployment

## Author

**Kavi Sowmiya**

AI & Data Science Student

## License

This project is created for educational and academic purposes.
