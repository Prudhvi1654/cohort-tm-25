from datasets import load_dataset
import pandas as pd
import os

os.makedirs("dataset", exist_ok=True)

print("Downloading dataset...")

dataset = load_dataset("abisee/cnn_dailymail", "3.0.0", split="train[:1000]")

df = pd.DataFrame({
    "article": dataset["article"],
    "summary": dataset["highlights"]
})

df.to_csv("dataset/news.csv", index=False)

print("Dataset downloaded successfully!")
print("Rows:", len(df))