<div class="jarvis">
  <div class="circle">J</div>
  <h1>J.A.R.V.I.S</h1>
  <p>PERSONAL AI ASSISTANT</p>

  <div id="status">System Ready</div>

  <div id="answer">
    Hello Faris Sir, how can I help you?
  </div>

  <button id="start">🎙 Start JARVIS</button>

  <div class="input">
    <input id="text" placeholder="Ask JARVIS anything">
    <button id="send">Send</button>
  </div>
</div>

body {
  background: #030712;
  color: #00eaff;
  font-family: Arial, sans-serif;
  text-align: center;
}

.jarvis {
  margin: 50px auto;
  max-width: 600px;
  padding: 25px;
}

.circle {
  width: 120px;
  height: 120px;
  border: 3px solid #00eaff;
  border-radius: 50%;
  margin: auto;
  display: grid;
  place-items: center;
  font-size: 60px;
  box-shadow: 0 0 35px #00eaff;
  animation: glow 2s infinite;
}

@keyframes glow {
  50% {
    box-shadow: 0 0 70px #0088ff;
  }
}

h1 {
  letter-spacing: 8px;
}

#status {
  margin: 25px;
}

#answer {
  background: #081629;
  border: 1px solid #00eaff;
  padding: 20px;
  border-radius: 12px;
  min-height: 50px;
  margin: 20px 0;
}

button {
  background: #062a46;
  color: #00eaff;
  border: 1px solid #00eaff;
  padding: 12px 20px;
  border-radius: 25px;
  cursor: pointer;
}

input {
  padding: 12px;
  width: 65%;
  background: #081629;
  color: white;
  border: 1px solid #00eaff;
  border-radius: 8px;
}

const answer = document.getElementById("answer");
const status = document.getElementById("status");

function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";
  speechSynthesis.cancel();
  speechSynthesis.speak(speech);
}

function reply(text) {
  answer.textContent = text;
  speak(text);
}

function command(text) {
  text = text.toLowerCase().trim();

  if (text.includes("hello jarvis")) {
    reply("Hello Faris Sir, how can I help you?");
    return;
  }

  if (text.includes("open youtube")) {
    reply("Opening YouTube, Faris Sir");
    window.open("https://youtube.com", "_blank");
    return;
  }

  if (text.includes("open google")) {
    reply("Opening Google");
    window.open("https://google.com", "_blank");
    return;
  }

  if (text.includes("open github")) {
    reply("Opening GitHub");
    window.open("https://github.com", "_blank");
    return;
  }

  if (text.includes("open gmail")) {
    reply("Opening Gmail");
    window.open("https://gmail.com", "_blank");
    return;
  }

  if (text.includes("what is your name")) {
    reply("I am JARVIS, your personal AI assistant.");
    return;
  }

  if (text.includes("who created you")) {
    reply("I was created by Faris Sir.");
    return;
  }

  reply("I heard you say: " + text +
    ". To answer advanced questions, connect an AI service.");
}

document.getElementById("send").onclick = () => {
  command(document.getElementById("text").value);
};

document.getElementById("text").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    command(e.target.value);
  }
};

document.getElementById("start").onclick = () => {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    reply("Voice recognition is not supported here.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.continuous = true;

  recognition.onstart = () => {
    status.textContent = "Listening for Hello Jarvis...";
  };

  recognition.onresult = event => {
    const text =
      event.results[event.results.length - 1][0].transcript;

    command(text);
  };

  recognition.onerror = () => {
    status.textContent = "Voice recognition error";
  };

  recognition.start();
  reply("JARVIS activated. I am listening, Faris Sir.");
};
