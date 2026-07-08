import ollama

def summarize_news(news_text):
    if not news_text or not news_text.strip():
        return ""

    response = ollama.chat(
        model="qwen2.5:3b",
        messages=[
            {
                "role": "system",
                "content": "You are an AI News Summarizer. Summarize the article in 5 to 6 lines using simple English."
            },
            {
                "role": "user",
                "content": news_text
            }
        ]
    )
    return response.get("message", {}).get("content", "").strip()
