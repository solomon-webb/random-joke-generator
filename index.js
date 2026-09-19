document.getElementById("years").innerHTML = new Date().getFullYear();

const CopyText = document.getElementById("show");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");
const feedback = document.getElementById("feedback");
const cont = document.getElementById("container");
const Note = document.getElementById("Notice");
const btn = document.getElementById("btn");
const toast = document.getElementById("toast");

function showToast(message, type = "success") {
    toast.textContent = message;
    toast.className = `toast show ${type === "error" ? "error" : ""}`.trim();

    clearTimeout(showToast.timeoutId);
    showToast.timeoutId = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

async function GetJoke() {
    const category = document.getElementById("category").value;
    const apiCategory = category && category.length ? category : "Any";

    btn.disabled = true;
    btn.textContent = "Loading...";
    CopyText.textContent = "Loading a funny one...";
    Note.textContent = "";

    try {
        const response = await fetch(
            `https://v2.jokeapi.dev/joke/${encodeURIComponent(apiCategory)}?blacklistFlags=nsfw,racist,sexist`
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const res = await response.json();
        let displayJoke = "";

        if (res.type === "single") {
            displayJoke = res.joke;
        } else if (res.type === "twopart") {
            displayJoke = `${res.setup} - ${res.delivery}`;
        } else {
            throw new Error("Invalid joke format");
        }

        CopyText.textContent = displayJoke;
        Note.textContent = "Click the joke or copy button to copy it.";

        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const speech = new SpeechSynthesisUtterance(displayJoke);
            window.speechSynthesis.speak(speech);
        }

        showToast("New joke loaded!", "success");
    } catch (error) {
        console.error(error);
        CopyText.textContent = "Failed to load a joke. Please try again.";
        Note.textContent = "Try again in a moment.";
        showToast("Unable to load joke. Please try again.", "error");
    } finally {
        btn.disabled = false;
        btn.textContent = "Get Joke";
    }
}

btn.addEventListener("click", GetJoke);

function copy() {
    const text = CopyText.textContent.trim();

    if (!text || text.includes("Loading") || text.includes("Failed to load a joke")) {
        showToast("There is no joke to copy yet.", "error");
        return;
    }

    navigator.clipboard.writeText(text)
        .then(() => showToast("Joke copied!", "success"))
        .catch(() => showToast("Copy failed. Please try again.", "error"));
}

CopyText.addEventListener("click", copy);
copyBtn.addEventListener("click", copy);

function speakJoke() {
    const text = CopyText.textContent.trim();

    if (!text || text.includes("Loading") || text.includes("Failed to load a joke")) {
        showToast("There is no joke to speak yet.", "error");
        return;
    }

    if (!("speechSynthesis" in window)) {
        showToast("Speech is not supported on this device.", "error");
        return;
    }

    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(speech);
    showToast("Playing joke audio...", "success");
}

speakBtn.addEventListener("click", speakJoke);

function showFeedback() {
    feedback.classList.add("show");
    cont.style.filter = "blur(10px)";
}

setTimeout(() => {
    feedback.classList.add("show");
    cont.style.filter = "blur(5px)";
}, 15000);

function Cancle() {
    feedback.classList.remove("show");
    cont.style.filter = "none";
}

document.getElementById("ShowFeedback").addEventListener("click", showFeedback);

function SEndFeedback() {
    let text = document.getElementById("feedb").value.trim();
    if (!text) {
        showToast("Please enter your feedback first.", "error");
        return false;
    }

    const phoneNumber = "08165164319";
    const send = `My feedback about your joke generator website: ${text}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(send)}`;
    window.open(url, "_blank");
    showToast("Opening WhatsApp...", "success");
    return false;
}

document.getElementById("Sendbtn").addEventListener("click", SEndFeedback);
