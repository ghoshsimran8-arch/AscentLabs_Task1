from flask import Flask, request, jsonify
from flask_cors import CORS
import random

from backend.responses import ANSWERS

app = Flask(__name__)

# Allow requests from the Netlify website
CORS(app, origins=["https://cosmic-answer.netlify.app"])

@app.route("/")
def home():
    return jsonify({
        "message": "Magic 8-Ball API is running!"
    })

@app.route("/api/ask", methods=["POST"])
def ask_question():

    data = request.get_json(silent=True) or {}
    question = data.get("question", "").strip()

    if not question:
        return jsonify({
            "error": "Please enter a question first!"
        }), 400

    if question.lower() == "quit":
        return jsonify({
            "answer": "Thanks for playing, bestie! Goodbye! 💗",
            "quit": True
        })

    answer = random.choice(ANSWERS)

    return jsonify({
        "question": question,
        "answer": answer,
        "quit": False
    })

if __name__ == "__main__":
    app.run(debug=True)