import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from summarizer import summarize_news

frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend"))
app = Flask(__name__, static_folder=frontend_dir, static_url_path="")
CORS(app)

@app.route("/")
def home():
    return app.send_static_file("index.html")

@app.route("/summarize", methods=["POST"])
def summarize():
    data = request.get_json(silent=True)
    article = ""
    if data:
        article = data.get("text", "") or ""

    if not article.strip():
        return jsonify({
            "summary": "",
            "error": "Please enter some news text to summarize."
        }), 400

    summary = summarize_news(article)
    return jsonify({
        "summary": summary
    })

if __name__ == "__main__":
    app.run(debug=True)
