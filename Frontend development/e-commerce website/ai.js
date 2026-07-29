function toggleChat() {
    let chat = document.getElementById("chatbot");

    if (chat.style.display === "none" || chat.style.display === "") {
        chat.style.display = "block";
    } else {
        chat.style.display = "none";
    }
}

function sendMessage() {
    let input = document.getElementById("userInput");
    let chat = document.getElementById("chatBody");

    let userText = input.value.trim();
    if (userText === "") return;

    chat.innerHTML += "<p><b>You:</b> " + userText + "</p>";

    let reply = "Sorry, I didn't understand 😅 Try asking about price, offers, or delivery!";

    if (userText.toLowerCase().includes("hello") || userText.toLowerCase().includes("hi")) {
        reply = "Hi there! 😊 Welcome to Elysara! How can I help you?";
    } 
    else if (userText.toLowerCase().includes("price")) {
        reply = "Our products start from ₹999 💸";
    } 
    else if (userText.toLowerCase().includes("offer") || userText.toLowerCase().includes("discount")) {
        reply = "We have 30% OFF on your first order! 🔥";
    } 
    else if (userText.toLowerCase().includes("delivery")) {
        reply = "Delivery takes 3-5 business days 🚚";
    }
    else if (userText.toLowerCase().includes("return") || userText.toLowerCase().includes("refund")) {
        reply = "We have a 7-day easy return policy 🔄";
    }
    else if (userText.toLowerCase().includes("payment")) {
        reply = "We accept UPI, Credit/Debit Cards, and Net Banking 💳";
    }
    else if (userText.toLowerCase().includes("contact") || userText.toLowerCase().includes("support")) {
        reply = "You can reach us at support@elysara.com 📧";
    }
    else if (userText.toLowerCase().includes("bye") || userText.toLowerCase().includes("goodbye")) {
        reply = "Goodbye! Happy Shopping! 👋";
    }

    chat.innerHTML += "<p><b>AI:</b> " + reply + "</p>";

    input.value = "";
    chat.scrollTop = chat.scrollHeight;
}

// Send message on Enter key press
document.getElementById("userInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});