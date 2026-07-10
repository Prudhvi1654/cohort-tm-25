# 🚀 Quick Start Guide

This guide helps you run the project in under 5 minutes.

---

# Step 1 Install Python Packages

```bash
pip install -r backend/requirements.txt
```

---

# Step 2 Install Frontend Packages

```bash
cd frontend

npm install
```

---

# Step 3 Install Ollama

Download from

https://ollama.com

Verify

```bash
ollama --version
```

---

# Step 4 Download Qwen2.5

```bash
ollama pull qwen2.5
```

---

# Step 5 Start Backend

Open Terminal 1

```bash
cd backend

python app.py
```

Backend

```
http://127.0.0.1:5000
```

---

# Step 6 Start Frontend

Open Terminal 2

```bash
cd frontend

npm run dev
```

Frontend

```
http://localhost:5173
```

---

# Step 7 Open Browser

Visit

```
http://localhost:5173
```

Paste a news article and click **Summarize**.

---

# Fine-Tuning

Prepare Dataset

```bash
python fine_tuning/prepare_dataset.py
```

Train

```bash
python fine_tuning/train.py
```

Adapter files will be saved in

```
outputs/
```

---

# Project Files

| File | Purpose |
|------|---------|
| backend/app.py | Flask API |
| backend/summarizer.py | Calls Ollama |
| frontend/src/components/NewsSummarizer.jsx | React UI |
| fine_tuning/prepare_dataset.py | CSV to JSONL |
| fine_tuning/train.py | LoRA Training |
| dataset/news.csv | Training Dataset |

---

# Common Issues

### Backend not starting

Install requirements again.

```bash
pip install -r backend/requirements.txt
```

---

### Frontend not starting

```bash
npm install
```

---

### Ollama not working

```bash
ollama serve
```

---

### Model not found

```bash
ollama pull qwen2.5
```

---

### LoRA Training Error

Use Google Colab if your PC does not have enough RAM or GPU.

---

Happy Summarizing!
