// ====================================
// COSMIC BESTIE - MAGIC 8 BALL
// Frontend JavaScript
// ====================================

// Get HTML elements
const questionInput = document.getElementById("question");
const askButton = document.getElementById("askBtn");
const answerElement = document.getElementById("answer");
const answerCard = document.getElementById("answerCard");
const historyList = document.getElementById("historyList");
const clearButton = document.getElementById("clearBtn");

// Store previous questions
let history = [];

// Ask the backend for a prediction
async function askQuestion() {

    const question = questionInput.value.trim();

    // Check for empty input
    if (!question) {
        answerElement.textContent = "Bestie, ask me something first! 💗";
        return;
    }

    askButton.disabled = true;
    askButton.textContent = "Consulting the universe... ✨";

    try {

        // Send question to Python Flask backend
        const response = await fetch("https://cosmicoracle.onrender.com/api/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question
            })
        });

        const data = await response.json();

        // Handle errors
        if (!response.ok) {
            throw new Error(data.error || "Something went wrong!");
        }

        // Handle quit command
        if (data.quit) {
            answerElement.textContent = data.answer;
            questionInput.value = "";
            return;
        }

        // Display the prediction
        answerElement.textContent = data.answer;

        // Replay answer animation
        answerCard.classList.remove("reveal");
        void answerCard.offsetWidth;
        answerCard.classList.add("reveal");

        // Save question and answer
        history.unshift({
            question: data.question,
            answer: data.answer
        });

        // Display history
        displayHistory();

        // Clear input
        questionInput.value = "";
        questionInput.focus();

    } catch (error) {

        answerElement.textContent =
            "Oops! The universe is unavailable. Please try again. 🌙";

        console.error("Error:", error);

    } finally {

        askButton.disabled = false;
        askButton.textContent = "Reveal My Fate ✨";

    }
}


// Display previous questions
function displayHistory() {

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.innerHTML =
            '<p class="empty-history">Your cosmic secrets will appear here ♡</p>';

        return;
    }

    history.forEach((item) => {

        const historyItem = document.createElement("div");
        historyItem.className = "history-item";

        const questionText = document.createElement("p");
        questionText.textContent = "💭 " + item.question;

        const answerText = document.createElement("p");
        answerText.className = "history-answer";
        answerText.textContent = "🔮 " + item.answer;

        historyItem.appendChild(questionText);
        historyItem.appendChild(answerText);

        historyList.appendChild(historyItem);

    });

}


// Clear previous history
function clearHistory() {

    history = [];
    displayHistory();

}


// Button click event
askButton.addEventListener("click", askQuestion);


// Press Enter to ask a question
questionInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        askQuestion();
    }

});


// Clear history button
clearButton.addEventListener("click", clearHistory);


// Initial history display
displayHistory();
