// =====================================
// JINGLECARDS - MAIN JAVASCRIPT
// =====================================

// Theme selection

function chooseTheme(theme) {
    localStorage.setItem("selectedTheme", theme);
    window.location.href = "/create";
}

// Live message preview

const messageInput = document.getElementById("message-input");
const signatureInput = document.getElementById("signature-input");

const cardMessage = document.getElementById("card-message");
const cardSignature = document.getElementById("card-signature");

if (messageInput) {
    messageInput.addEventListener("input", function () {
        cardMessage.textContent =
            this.value || "Wishing you a season filled with joy and magic!";
    });
}

if (signatureInput) {
    signatureInput.addEventListener("input", function () {
        cardSignature.textContent =
            this.value || "With love ❤️";
    });
}
