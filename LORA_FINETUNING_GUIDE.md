# LoRA Fine-Tuning Guide

## Project Overview

This project fine-tunes the **Qwen2.5 Large Language Model** using **LoRA (Low-Rank Adaptation)** for better news summarization.

The web application uses:

- React + Vite (Frontend)
- Flask (Backend)
- Ollama (Local LLM)
- Qwen2.5
- LoRA Fine-Tuning
- Google Colab for Training

---

# Why LoRA?

Large Language Models contain billions of parameters.

Training all of them requires expensive GPUs.

LoRA trains only a very small number of parameters instead of the entire model.

Benefits:

- Faster Training
- Lower Memory Usage
- Smaller Model Size
- Better Performance on Custom Data

---

# Why Google Colab?

LoRA training needs a GPU.

Most laptops do not have enough GPU memory or RAM.

Therefore, the model was fine-tuned using **Google Colab**, which provides a free GPU.

Workflow:

Dataset

↓

Upload to Google Colab

↓

Fine-Tune using LoRA

↓

Download Adapter Files

↓

Copy Adapter Files into

```
outputs/
```

↓

Use with Ollama

---

# Fine-Tuning Workflow

```
news.csv

↓

prepare_dataset.py

↓

train.jsonl

↓

Google Colab

↓

LoRA Training

↓

Adapter Files

↓

outputs/

↓

Ollama Custom Model

↓

Flask Backend

↓

React Frontend
```

---

# Folder Structure

```
DailyNewsSummarizer

backend/

frontend/

dataset/

fine_tuning/

outputs/

screenshots/

README.md

QUICKSTART.md

LORA_FINETUNING_GUIDE.md
```

---

# Dataset

Dataset location

```
dataset/news.csv
```

Example

```csv
article,summary

Long News Article...

Short Summary
```

---

# Step 1 - Prepare Dataset

Run

```bash
python fine_tuning/prepare_dataset.py
```

This converts

```
CSV

↓

JSONL
```

Generated file

```
train.jsonl
```

---

# Step 2 - Open Google Colab

Upload

- train.py
- train.jsonl

Install required libraries

```python
transformers

datasets

peft

trl

accelerate

bitsandbytes
```

Load

```
Qwen2.5
```

Apply

```
LoRA
```

Train the model.

---

# Step 3 - Generated Files

After training completes, Google Colab generates

```
adapter_model.safetensors

adapter_config.json

tokenizer.json

tokenizer_config.json

chat_template.jinja

README.md
```

---

# Step 4 - Download Outputs

Download the generated files from Google Colab.

Copy them into

```
outputs/
```

These files are your LoRA Adapter.

---

# Outputs Folder

```
outputs/

adapter_model.safetensors

adapter_config.json

tokenizer.json

tokenizer_config.json

chat_template.jinja

README.md
```

These files are much smaller than the original model because LoRA stores only the learned changes.

---

# Create Ollama Custom Model

Create a Modelfile

Example

```
FROM qwen2.5

ADAPTER ./outputs
```

Create custom model

```bash
ollama create news-summarizer -f Modelfile
```

Run

```bash
ollama run news-summarizer
```

---

# Backend Integration

The Flask backend sends the article to Ollama.

```
React

↓

Flask

↓

Ollama

↓

Qwen2.5 + LoRA

↓

Summary

↓

Frontend
```

---

# Files Used

| File | Purpose |
|------|---------|
| prepare_dataset.py | Converts CSV into JSONL |
| train.py | LoRA Training Script |
| outputs/ | Stores LoRA Adapter Files |
| app.py | Flask Backend |
| summarizer.py | Connects Flask with Ollama |
| NewsSummarizer.jsx | React Frontend |

---

# Training Configuration

Base Model

```
Qwen2.5
```

Training Method

```
LoRA
```

Frameworks

- Transformers
- PEFT
- PyTorch

Output

```
LoRA Adapter
```

---

# Advantages of LoRA

- Faster Training
- Lower GPU Usage
- Smaller Storage
- Better Domain Knowledge
- Easy to Update
- Works with Ollama

---

# Common Issues

## Out of Memory

Use Google Colab instead of local PC.

---

## Model Not Found

```bash
ollama pull qwen2.5
```

---

## Ollama Not Running

```bash
ollama serve
```

---

## Backend Cannot Connect

Start Flask

```bash
python app.py
```

---

## Frontend Cannot Connect

Start React

```bash
npm run dev
```

---

# Learning Outcomes

After completing this project you will understand

- Dataset Preparation
- JSONL Formatting
- LoRA Fine-Tuning
- Google Colab Training
- Ollama Custom Models
- Flask APIs
- React Frontend
- Local AI Deployment

---

# Summary

This project demonstrates a complete end-to-end AI application.

```
Dataset

↓

JSONL

↓

LoRA Training

↓

Outputs

↓

Ollama Custom Model

↓

Flask Backend

↓

React Frontend

↓

AI Generated News Summary
```

The model is fine-tuned using LoRA in Google Colab and integrated with Ollama to provide fast, private, and accurate news summarization on a local machine.