const API_URL = "http://127.0.0.1:8000";


const input =
    document.getElementById("message-input");

const sendButton =
    document.getElementById("send-button");

const chatContainer =
    document.getElementById("chat-container");

const newChatButton =
    document.getElementById("new-chat-button");


let conversation = [];


function addMessage(text, role) {

    const message =
        document.createElement("div");

    message.classList.add(
        "message",
        role
    );


    const content =
        document.createElement("div");

    content.classList.add(
        "message-content"
    );


    content.textContent = text;


    message.appendChild(content);

    chatContainer.appendChild(message);


    chatContainer.scrollTop =
        chatContainer.scrollHeight;


    return content;
}


function showWelcome() {

    chatContainer.innerHTML = `

        <div class="welcome">

            <h2>
                How can I help you?
            </h2>

            <p>
                Ask Rora anything.
            </p>

        </div>

    `;
}


async function sendMessage() {

    const message =
        input.value.trim();


    if (!message) {
        return;
    }


    // Remove welcome screen

    const welcome =
        document.querySelector(".welcome");

    if (welcome) {
        welcome.remove();
    }


    // Display user message

    addMessage(
        message,
        "user"
    );


    // Add to conversation

    conversation.push({
        role: "user",
        content: message
    });


    // Clear input

    input.value = "";

    input.style.height = "auto";


    // Disable button

    sendButton.disabled = true;


    // Show thinking

    const thinking =
        addMessage(
            "Thinking...",
            "assistant"
        );


    try {

        const response =
            await fetch(
                `${API_URL}/chat`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        messages:
                            conversation
                    })
                }
            );


        if (!response.ok) {

            throw new Error(
                `HTTP error: ${response.status}`
            );

        }


        const data =
            await response.json();


        // Replace thinking text

        thinking.textContent =
            data.response;


        // Store assistant response

        conversation.push({
            role: "assistant",
            content: data.response
        });


    } catch (error) {

        console.error(error);

        thinking.textContent =
            "Sorry, something went wrong. Please try again.";

    } finally {

        sendButton.disabled = false;

        input.focus();

    }
}


function newChat() {

    conversation = [];

    showWelcome();

    input.value = "";

    input.focus();

}


sendButton.addEventListener(
    "click",
    sendMessage
);


newChatButton.addEventListener(
    "click",
    newChat
);


input.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter"
            && !event.shiftKey
        ) {

            event.preventDefault();

            sendMessage();

        }

    }
);


input.addEventListener(
    "input",
    function() {

        this.style.height =
            "auto";

        this.style.height =
            `${this.scrollHeight}px`;

    }
);