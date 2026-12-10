from flask import Flask, request, jsonify
import random

from responses import ANSWERS

# Create Flask application
app = Flask(
    __name__,
    static_folder="../frontend",
    static_url_path=""
)


# Home page
@app.route("/")
def home():
    return app.send_static_file("index.html")


# API to receive questions and return answers
@app.route("/api/ask", methods=["POST"])
def ask_question():

    data = request.get_json(silent=True) or {}

    question = data.get("question", "").strip()

    # Check for empty questions
    if not question:
        return jsonify({
            "error": "Please enter a question first!"
        }), 400

    # Check if user wants to quit
    if question.lower() == "quit":
        return jsonify({
            "answer": "Thanks for playing, bestie! Goodbye! 💗",
            "quit": True
        })

    # Generate a random answer
    answer = random.choice(ANSWERS)

    return jsonify({
        "question": question,
        "answer": answer,
        "quit": False
    })


# Run the application
if __name__ == "__main__":
    app.run(debug=True)