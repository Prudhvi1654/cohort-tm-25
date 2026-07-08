import pandas as pd
import json
import os

# Read CSV dataset
df = pd.read_csv("dataset/news.csv")

training_data = []

for _, row in df.iterrows():

    training_data.append({
        "instruction": "Summarize the following news article.",
        "input": row["article"],
        "output": row["summary"]
    })

os.makedirs("dataset", exist_ok=True)

with open("dataset/news_train.json", "w", encoding="utf-8") as f:
    json.dump(training_data, f, indent=4, ensure_ascii=False)

print("✅ JSON dataset created successfully!")
print("Saved as dataset/news_train.json")
print("Total samples:", len(training_data))