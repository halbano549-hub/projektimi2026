const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');

const responses = {
    "hekur": "Hekuri (Fe) është jetik për njeriun sepse formon hemoglobinën që transporton oksigjenin në gjak.",
    "karbon": "Karboni (C) është baza e jetës dhe e industrisë organike. Ai mund të formojë lidhje të shumta me elemente të tjerë.",
    "oksigjen": "Oksigjeni përbën rreth 65% të masës së trupit të njeriut dhe është i domosdoshëm për frymëmarrjen qelizore.",
    "ndotje": "Ndotja mund të vijë nga metalet e rënda si plumbi dhe mërkuri, të cilat dëmtojnë rëndë mjedisin.",
    "industri": "Në industri, elementet përdoren për të krijuar plastikë, fibra sintetike dhe medikamente.",
    "pershendetje": "Përshëndetje! Unë jam asistenti yt kimik. Më pyet për elementet, industrinë ose mjedisin.",
    "tung": "Mirupafshim! Shpresoj të të kem ndihmuar me projektin.",
    "default": "Më vjen keq, nuk e kuptova pyetjen. Provo të pyesësh për 'hekurin', 'karbonin', 'ndotjen' ose 'industrinë'."
};

function sendMessage() {
    const text = userInput.value.toLowerCase().trim();
    if (text === "") return;

    appendMessage(userInput.value, 'user-msg');
    userInput.value = "";

    setTimeout(() => {
        let reply = responses["default"];
        
        for (let key in responses) {
            if (text.includes(key)) {
                reply = responses[key];
                break;
            }
        }
        appendMessage(reply, 'bot-msg');
    }, 500);
}

function appendMessage(text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`;
    msgDiv.innerText = text;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

userInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
