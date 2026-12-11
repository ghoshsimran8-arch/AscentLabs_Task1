import random
from backend.responses import ANSWERS

print("Welcome to Magic 8-Ball!")

while True:
    question = input("\nAsk your question (or type quit): ").strip()

    if question.lower() == "quit":
        print("Thanks for playing, bestie! Goodbye!")
        break

    if not question:
        print("Please enter a question!")
        continue

    answer = random.choice(ANSWERS)
    print("Magic 8-Ball says:", answer)