// =====================================
// JINGLECARDS - MAIN JAVASCRIPT
// =====================================

// Theme selection

function chooseTheme(theme) {
    localStorage.setItem("selectedTheme", theme);
    window.location.href = "/create";
}

// Theme designs

const themeDesigns = {
    classic: ["#174b34", "#08271d", "#e8c779"],
    pink: ["#f6c5d8", "#a94f78", "#ffffff"],
    winter: ["#d9efff", "#6d9fca", "#ffffff"],
    gold: ["#806329", "#35270e", "#f8df91"],
    cute: ["#f4b8b8", "#a84d65", "#fff0cc"],
    cozy: ["#8a5638", "#422a20", "#f4d2a0"],
    midnight: ["#34275f", "#101b3c", "#d9c7ff"],
    minimal: ["#e9e5dc", "#aaa397", "#ffffff"],
    vintage: ["#9b704b", "#563c2d", "#e9c99a"],
    candy: ["#d95b69", "#a72f48", "#ffffff"],
    forest: ["#276343", "#102d21", "#b8d99c"],
    aurora: ["#3b8290", "#34265f", "#d9f5ff"]
};

// Apply selected theme

function applyTheme() {
    const selectedTheme = localStorage.getItem("selectedTheme") || "classic";
    const design = themeDesigns[selectedTheme];

    const card = document.getElementById("christmas-card");

    if (card && design) {
        card.style.background =
            `radial-gradient(circle at top, ${design[0]}, transparent 65%),
             linear-gradient(145deg, ${design[0]}, ${design[1]})`;

        card.style.borderColor = design[2];
    }
}

// Live title preview

const titleInput = document.getElementById("title-input");
const cardTitle = document.getElementById("card-title");

if (titleInput) {
    titleInput.addEventListener("input", function () {
        cardTitle.textContent =
            this.value || "Merry Christmas";
    });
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

// Run when editor opens

applyTheme();

// Font selection

const fontSelect = document.getElementById("font-select");

if (fontSelect) {
    fontSelect.addEventListener("change", function () {
        const selectedFont = this.value;

        document.getElementById("christmas-card").style.fontFamily =
            selectedFont;
    });
}
// Christmas decoration selection

const decorationSelect = document.getElementById("decoration-select");
const cardDecorations = document.getElementById("card-decorations");

if (decorationSelect && cardDecorations) {

    decorationSelect.addEventListener("change", function () {

        const decoration = this.value;

        cardDecorations.innerHTML = "";

        if (decoration) {

            const item = document.createElement("span");

            item.textContent = decoration;
            item.className = "card-decoration";

            cardDecorations.appendChild(item);
        }
    });
}
// =====================================
// MULTIPLE CHRISTMAS DECORATIONS
// =====================================

const cardDecorations = document.getElementById("card-decorations");

// Add decorations

function addDecoration(decoration) {

    if (!cardDecorations) return;

    const item = document.createElement("span");

    item.textContent = decoration;
    item.className = "card-decoration";

    cardDecorations.appendChild(item);
}

// Clear all decorations

function clearDecorations() {

    if (cardDecorations) {
        cardDecorations.innerHTML = "";
    }
}
