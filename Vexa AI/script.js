
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");

// Add a message to chat
function addMessage(text, sender) {
    const message = document.createElement("div");
    message.className = "message " + sender;

    if (sender === "bot") {
        const avatar = document.createElement("div");
        avatar.className = "chat-avatar";
        avatar.textContent = "V";
        message.appendChild(avatar);
    }

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = text;

    message.appendChild(bubble);
    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;
}

// Demo response (not a real AI yet)
function getDemoResponse(question) {
    const q = question.toLowerCase();

    if (q.includes("hello") || q.includes("hi")) {
        return "Hello! 👋 I'm Vexa. How can I help you today?";
    }

    if (q.includes("study") || q.includes("math")) {
        return "I'd love to help with your studies! 📚 Please share your question.";
    }

    if (q.includes("problem") || q.includes("help")) {
        return "I'm here to help. Tell me a little more about your problem.";
    }

    if (q.includes("career")) {
        return "Let's explore your interests, skills and future career options together!";
    }

    return "Thank you for sharing that with me! 💜 This is currently a demo interface. Real AI intelligence will be connected in our next development phase.";
}

// Send message
chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const question = userInput.value.trim();

    if (!question) return;

    addMessage(question, "user");
    userInput.value = "";

    setTimeout(function() {
        const answer = getDemoResponse(question);
        addMessage(answer, "bot");
    }, 500);
});

// Feature cards
document.querySelectorAll(".feature-card").forEach(card => {
    card.addEventListener("click", function() {
        userInput.value = this.dataset.prompt;
        userInput.focus();
    });
});

// Sidebar navigation
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function() {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});
