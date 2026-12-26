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

if (titleInput && cardTitle) {
    titleInput.addEventListener("input", function () {
        cardTitle.textContent = this.value || "Merry Christmas";
    });
}

// Live message preview

const messageInput = document.getElementById("message-input");
const signatureInput = document.getElementById("signature-input");

const cardMessage = document.getElementById("card-message");
const cardSignature = document.getElementById("card-signature");

if (messageInput && cardMessage) {
    messageInput.addEventListener("input", function () {
        cardMessage.textContent =
            this.value || "Wishing you a season filled with joy and magic!";
    });
}

if (signatureInput && cardSignature) {
    signatureInput.addEventListener("input", function () {
        cardSignature.textContent = this.value || "With love ❤️";
    });
}

// Font selection

const fontSelect = document.getElementById("font-select");
const christmasCard = document.getElementById("christmas-card");

if (fontSelect && christmasCard) {
    fontSelect.addEventListener("change", function () {
        christmasCard.style.fontFamily = this.value;
    });
}

// Christmas decorations

const cardDecorations = document.getElementById("card-decorations");
let selectedDecoration = null;
// Add decorations

function addDecoration(decoration) {

    if (!cardDecorations) return;

    const item = document.createElement("span");

    item.textContent = decoration;
    item.className = "card-decoration";
    item.style.touchAction = "none";
    item.style.cursor = "grab";

    cardDecorations.appendChild(item);
    item.addEventListener("click", function () {

    if (selectedDecoration) {
        selectedDecoration.classList.remove("selected-decoration");
    }

    selectedDecoration = item;
    item.classList.add("selected-decoration");

    const sizeSlider = document.getElementById("decoration-size");

    if (sizeSlider) {
        sizeSlider.value = parseInt(item.style.fontSize) || 35;
        document.getElementById("decoration-size-value").textContent =
            sizeSlider.value + "px";
    }
});

    // Enable mouse and touchscreen dragging

    item.addEventListener("pointerdown", function (event) {

        event.preventDefault();

        const card = document.getElementById("christmas-card");
        const rect = card.getBoundingClientRect();

        const startX = event.clientX;
        const startY = event.clientY;

        const startLeft = item.offsetLeft;
        const startTop = item.offsetTop;

        item.style.left = startLeft + "px";
        item.style.top = startTop + "px";
        item.style.right = "auto";
        item.style.bottom = "auto";

        item.style.cursor = "grabbing";

        item.setPointerCapture(event.pointerId);

        function moveDecoration(e) {

            const newLeft = Math.max(
                0,
                Math.min(
                    rect.width - item.offsetWidth,
                    startLeft + e.clientX - startX
                )
            );

            const newTop = Math.max(
                0,
                Math.min(
                    rect.height - item.offsetHeight,
                    startTop + e.clientY - startY
                )
            );

            item.style.left = newLeft + "px";
            item.style.top = newTop + "px";
        }

        function stopDragging() {
            item.style.cursor = "grab";

            item.removeEventListener("pointermove", moveDecoration);
            item.removeEventListener("pointerup", stopDragging);
            item.removeEventListener("pointercancel", stopDragging);
        }

        item.addEventListener("pointermove", moveDecoration);
        item.addEventListener("pointerup", stopDragging);
        item.addEventListener("pointercancel", stopDragging);

    });
}

// Clear decorations

function clearDecorations() {
    if (cardDecorations) {
        cardDecorations.innerHTML = "";
        selectedDecorations = null;
    }
}

// Apply theme when editor opens

applyTheme();
// =====================================
// CARD BACKGROUND SELECTION
// =====================================

const backgroundSelect = document.getElementById("background-select");

if (backgroundSelect && christmasCard) {

    backgroundSelect.addEventListener("change", function () {

        const selectedBackground = this.value;

        christmasCard.dataset.background = selectedBackground;

    });
}
// Decoration resizing

const decorationSize = document.getElementById("decoration-size");
const decorationSizeValue = document.getElementById("decoration-size-value");

if (decorationSize) {
    decorationSize.addEventListener("input", function () {

        if (selectedDecoration) {
            selectedDecoration.style.fontSize = this.value + "px";
        }

        decorationSizeValue.textContent = this.value + "px";
    });
}

// Remove selected decoration

function removeSelectedDecoration() {

    if (selectedDecoration) {
        selectedDecoration.remove();
        selectedDecoration = null;
    }
}
