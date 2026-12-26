const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(message, sender) {

    const messageElement = document.createElement("p");

    messageElement.textContent = sender + ": " + message;

    chatBox.appendChild(messageElement);

}

function getBotResponse(message) {

    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {

        return "Hello! Welcome to UMAAL Technologies. How can I help you?";

    }

    else if (message.includes("products")) {

        return "We offer Smartwatches, Wireless Earbuds, Bluetooth Headphones, Bluetooth Speakers and Mobile Accessories.";

    }

    else if (message.includes("about")) {

        return "UMAAL Technologies is a consumer electronics brand established in 2026.";

    }

    else if (message.includes("name")) {

        return "I am UMAAL Assistant, your smart companion for everyday technology.";

    }

    else {

        return "Sorry, I couldn't understand your question. Please try asking about UMAAL or our products.";

    }

}

function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "You");

    const response = getBotResponse(message);

    addMessage(response, "UMAAL Assistant");

    userInput.value = "";

}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        sendMessage();

    }

});