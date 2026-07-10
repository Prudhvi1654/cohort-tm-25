# 📰 Daily News Summarizer

An AI-powered web application that summarizes lengthy news articles into short, meaningful summaries using a locally running Large Language Model (LLM).

This project uses **Flask** for the backend, **React + Vite** for the frontend, **Ollama** to run the **Qwen2.5** model locally, and **LoRA (Low-Rank Adaptation)** for fine-tuning with custom news datasets.

---

# Project Overview

Reading long news articles takes time.

This application allows users to paste any news article into the website and instantly receive a concise AI-generated summary.

Everything runs locally using Ollama, which means your data stays on your own computer.

---

# Features

- Modern React UI
- AI-powered News Summarization
- Flask REST API
- Local LLM using Ollama
- Qwen2.5 Model
- LoRA Fine-tuning Support
- Responsive Design
- Error Handling
- Copy Summary Button
- Dark Theme UI

---

# Technologies Used

## Frontend

- React
- Vite
- JavaScript
- CSS

## Backend

- Python
- Flask
- Flask-CORS

## AI Technologies

- Ollama
- Qwen2.5
- LoRA
- Transformers
- PEFT
- PyTorch

---

# Project Structure

```
DailyNewsSummarizer/

│
├── backend/
│   ├── app.py
│   ├── summarizer.py
│   └── requirements.txt
│
├── dataset/
│   └── news.csv
│
├── fine_tuning/
│   ├── prepare_dataset.py
│   └── train.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── NewsSummarizer.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── outputs/
│
├── screenshots/
│
├── QUICKSTART.md
├── LORA_FINETUNING_GUIDE.md
└── README.md
```

---

# Project Workflow

```
User

↓

Frontend (React)

↓

Flask Backend

↓

Ollama

↓

Qwen2.5 Model

↓

Generated Summary

↓

Frontend Display
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/DailyNewsSummarizer.git

cd DailyNewsSummarizer
```

---

## Install Python Packages

```bash
pip install -r backend/requirements.txt
```

---

## Install Frontend Packages

```bash
cd frontend

npm install
```

---

# Install Ollama

Download and install Ollama from:

https://ollama.com

Verify installation:

```bash
ollama --version
```

---

# Download Qwen2.5 Model

```bash
ollama pull qwen2.5
```

---

# Running the Project

## Terminal 1

Backend

```bash
cd backend

python app.py
```

Runs on

```
http://127.0.0.1:5000
```

---

## Terminal 2

Frontend

```bash
cd frontend

npm run dev
```

Runs on

```
http://localhost:5173
```

Open

```
http://localhost:5173
```

---

# Dataset

Training data is stored inside

```
dataset/news.csv
```

Example

```csv
article,summary

Long News Article...,Short Summary...
```

---

# Preparing Dataset

Convert CSV into JSON format.

```bash
python fine_tuning/prepare_dataset.py
```

Output:

```
train.jsonl
```

---

# LoRA Fine-Tuning

Fine-tune the model

```bash
python fine_tuning/train.py
```

Generated files

```
adapter_model.safetensors

adapter_config.json

tokenizer.json

tokenizer_config.json
```

These files are stored inside

```
outputs/
```

---

# Why Google Colab?

LoRA training requires a GPU.

Many laptops do not have enough RAM or GPU memory.

Google Colab provides a free GPU, making training much faster.

Workflow:

Dataset

↓

Google Colab

↓

LoRA Training

↓

Download Adapter Files

↓

Place inside outputs/

↓

Use with Ollama

---

# Screenshots

Include these screenshots

- Project Structure
- Ollama Installed
- Qwen2.5 Download
- Dataset
- JSON Dataset
- LoRA Training
- Training Complete
- Outputs Folder
- Home Page
- Generated Summary

---

# Future Enhancements

- Live News API
- Multiple Language Support
- PDF Summarization
- User Login
- Save History
- Export Summary
- Voice Input
- Mobile App

---

# Learning Outcomes

This project demonstrates

- React Development
- Flask APIs
- REST Architecture
- Ollama Integration
- Prompt Engineering
- LoRA Fine-tuning
- Dataset Preparation
- Local AI Deployment

---

# License

This project is created for educational purposes.