# Quick Start Guide - Daily News Summarizer

## 🚀 5-Minute Quick Start

### 1. Install Requirements
```bash
pip install -r backend/requirements.txt
```

### 2. Start the Backend
```bash
cd backend
python app.py
```

### 3. Open in Browser
```
http://localhost:5000
```

### 4. Test It Out
- Copy any news article text
- Click "Summarize"
- Get instant AI summary!

---

## 📊 Fine-Tune with Your Data

### Prepare Dataset
```bash
cd fine\ tuning
python prepare_dataset.py
```

### Train the Model
```bash
python train.py
```

Done! Model saves to `lora_checkpoint/`

---

## 🔧 Project Files Explained

| File | Purpose |
|------|---------|
| `backend/app.py` | Flask server + API |
| `backend/summarizer.py` | AI summarization logic |
| `frontend/index.html` | Web UI |
| `frontend/script.js` | Frontend logic |
| `frontend/style.css` | Styling |
| `fine tuning/prepare_dataset.py` | Data formatting |
| `fine tuning/train.py` | LoRA fine-tuning |
| `dataset/news.csv` | Training data (20 samples) |

---

## 🎯 What Each Component Does

### Frontend (UI)
- Beautiful gradient design
- Text area for news input
- Copy button for summaries
- Real-time error messages

### Backend (API)
- Flask REST API
- Serves frontend HTML
- `/summarize` endpoint accepts news text
- Returns JSON with summary

### Summarizer
- Uses Ollama with Qwen model
- Can be enhanced with LoRA fine-tuning
- Produces 5-6 line summaries

### Fine-Tuning Pipeline
- **prepare_dataset.py**: Converts CSV → JSONL training format
- **train.py**: LoRA fine-tuning using PEFT library
- **Adapter**: Small weights (~50MB) improve summarization

---

## 📝 Dataset Format

Input: `dataset/news.csv`
```csv
article,summary
"Long news text here...","Short summary here..."
```

Output: `dataset/train.jsonl`
```json
{"messages": [
  {"role": "system", "content": "You are an AI News Summarizer..."},
  {"role": "user", "content": "...news text..."},
  {"role": "assistant", "content": "...summary..."}
]}
```

---

## 💡 Key Features

✅ **Modern UI** - Responsive design with gradient background  
✅ **Real-time Summarization** - Instant results  
✅ **Error Handling** - Graceful error messages  
✅ **Copy Button** - Easy sharing  
✅ **LoRA Fine-Tuning** - Improve accuracy with custom data  
✅ **Production Ready** - Can be deployed to cloud  

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Server won't start | Check Python path, install dependencies |
| Ollama not responding | Run `ollama serve` in another terminal |
| Slow summarization | Model loads on first request; wait 30s |
| Out of memory | Reduce batch size in `train.py` |

---

## 📈 Next Steps

1. Add more news to `dataset/news.csv`
2. Run fine-tuning: `python fine\ tuning\train.py`
3. Update `summarizer.py` to use trained model
4. Deploy to production server

---

## 🎓 Learning Outcomes

- **Full-stack development**: Frontend + Backend + ML
- **LoRA fine-tuning**: Parameter-efficient adaptation
- **Data pipelines**: Preparing data for training
- **API design**: RESTful endpoints
- **UI/UX**: Modern web interfaces

---

## 📞 Support

For issues with:
- **Frontend**: Check `frontend/` folder
- **Backend**: Check `backend/app.py` and `summarizer.py`
- **Training**: Check `fine tuning/train.py` and logs
- **Data**: Check `dataset/news.csv` format

---

Happy summarizing! 🎉
