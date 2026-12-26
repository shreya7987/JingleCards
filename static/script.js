// =====================================
// JINGLECARDS - MAIN JAVASCRIPT
// =====================================

// =====================================
// THEME SELECTION
// =====================================

function chooseTheme(theme) {
    localStorage.setItem("selectedTheme", theme);
    window.location.href = "/create";
}

// =====================================
// THEME DESIGNS
// =====================================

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

// =====================================
// APPLY SELECTED THEME
// =====================================

function applyTheme() {
    const selectedTheme =
        localStorage.getItem("selectedTheme") || "classic";

    const design = themeDesigns[selectedTheme];
    const card = document.getElementById("christmas-card");

    if (card && design) {
        card.style.background =
            `radial-gradient(circle at top, ${design[0]}, transparent 65%),
             linear-gradient(145deg, ${design[0]}, ${design[1]})`;

        card.style.borderColor = design[2];
    }
}

// =====================================
// LIVE TEXT PREVIEW
// =====================================

const titleInput = document.getElementById("title-input");
const cardTitle = document.getElementById("card-title");

if (titleInput && cardTitle) {
    titleInput.addEventListener("input", function () {
        cardTitle.textContent =
            this.value || "Merry Christmas";
    });
}

const messageInput = document.getElementById("message-input");
const signatureInput = document.getElementById("signature-input");

const cardMessage = document.getElementById("card-message");
const cardSignature = document.getElementById("card-signature");

if (messageInput && cardMessage) {
    messageInput.addEventListener("input", function () {
        cardMessage.textContent =
            this.value ||
            "Wishing you a season filled with joy and magic!";
    });
}

if (signatureInput && cardSignature) {
    signatureInput.addEventListener("input", function () {
        cardSignature.textContent =
            this.value || "With love ❤️";
    });
}

// =====================================
// FONT SELECTION
// =====================================

const fontSelect = document.getElementById("font-select");
const christmasCard = document.getElementById("christmas-card");

if (fontSelect && christmasCard) {
    fontSelect.addEventListener("change", function () {
        christmasCard.style.fontFamily = this.value;
    });
}

// =====================================
// DECORATIONS AND HISTORY
// =====================================

const cardDecorations =
    document.getElementById("card-decorations");

let selectedDecoration = null;

const boundDecorations = new WeakSet();

let undoStack = [];
let redoStack = [];

function saveHistory() {
    if (!cardDecorations) return;

    undoStack.push(cardDecorations.innerHTML);

    if (undoStack.length > 50) {
        undoStack.shift();
    }

    redoStack = [];
}

// =====================================
// SELECT DECORATION
// =====================================

function selectDecoration(item) {

    if (selectedDecoration) {
        selectedDecoration.classList.remove(
            "selected-decoration"
        );
    }

    selectedDecoration = item;

    item.classList.add("selected-decoration");

    const slider =
        document.getElementById("decoration-size");

    const value =
        document.getElementById("decoration-size-value");

    if (slider && value) {
        const size = parseInt(item.style.fontSize) || 35;

        slider.value = size;
        value.textContent = size + "px";
    }
}

// =====================================
// RESTORE DECORATION EVENTS
// =====================================

function restoreDecorationEvents() {

    if (!cardDecorations || !christmasCard) return;

    const items =
        cardDecorations.querySelectorAll(".card-decoration");

    items.forEach(function (item) {

        // Prevent duplicate event handlers
        if (boundDecorations.has(item)) return;

        boundDecorations.add(item);

        // Select and drag decoration
        item.addEventListener("pointerdown", function (event) {

            if (event.button !== 0) return;

            event.preventDefault();

            selectDecoration(item);

            const rect =
                christmasCard.getBoundingClientRect();

            const startX = event.clientX;
            const startY = event.clientY;

            const startLeft = item.offsetLeft;
            const startTop = item.offsetTop;

            let hasMoved = false;

            item.style.left = startLeft + "px";
            item.style.top = startTop + "px";

            item.style.right = "auto";
            item.style.bottom = "auto";

            item.style.cursor = "grabbing";

            item.setPointerCapture(event.pointerId);

            function moveDecoration(e) {

                if (!hasMoved) {
                    saveHistory();
                    hasMoved = true;
                }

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

                item.removeEventListener(
                    "pointermove",
                    moveDecoration
                );

                item.removeEventListener(
                    "pointerup",
                    stopDragging
                );

                item.removeEventListener(
                    "pointercancel",
                    stopDragging
                );
            }

            item.addEventListener(
                "pointermove",
                moveDecoration
            );

            item.addEventListener(
                "pointerup",
                stopDragging
            );

            item.addEventListener(
                "pointercancel",
                stopDragging
            );
        });
    });
}

// =====================================
// ADD DECORATIONS
// =====================================

function addDecoration(decoration) {

    if (!cardDecorations) return;

    saveHistory();

    const item = document.createElement("span");

    item.textContent = decoration;
    item.className = "card-decoration";

    item.style.fontSize = "35px";
    item.style.touchAction = "none";
    item.style.cursor = "grab";

    cardDecorations.appendChild(item);

    restoreDecorationEvents();
}

// =====================================
// CLEAR DECORATIONS
// =====================================

function clearDecorations() {

    if (!cardDecorations) return;

    if (!cardDecorations.children.length) return;

    saveHistory();

    cardDecorations.innerHTML = "";

    selectedDecoration = null;
}

// =====================================
// UNDO
// =====================================

function undoAction() {

    if (!cardDecorations || undoStack.length === 0) return;

    redoStack.push(cardDecorations.innerHTML);

    cardDecorations.innerHTML = undoStack.pop();

    selectedDecoration = null;

    restoreDecorationEvents();
}

// =====================================
// REDO
// =====================================

function redoAction() {

    if (!cardDecorations || redoStack.length === 0) return;

    undoStack.push(cardDecorations.innerHTML);

    cardDecorations.innerHTML = redoStack.pop();

    selectedDecoration = null;

    restoreDecorationEvents();
}

// =====================================
// APPLY THEME
// =====================================

applyTheme();

// =====================================
// CARD BACKGROUND EFFECTS
// =====================================

const backgroundSelect =
    document.getElementById("background-select");

const cardEffects =
    document.getElementById("card-effects");

function applyCardEffect(effect) {

    if (!cardEffects) return;

    cardEffects.innerHTML = "";

    let count = 0;
    let className = "";
    let symbols = [];

    if (effect === "snow") {

        count = 25;
        className = "snowflake-effect";
        symbols = ["❄", "❅", "❆"];

    } else if (effect === "gold") {

        count = 20;
        className = "sparkle-effect";
        symbols = ["✨", "✦", "✧"];

    } else if (effect === "bokeh") {

        count = 14;
        className = "bokeh-effect";

    } else if (effect === "gradient") {

        count = 7;
        className = "aurora-effect";
    }

    for (let i = 0; i < count; i++) {

        const particle = document.createElement("span");

        particle.className = className;

        particle.style.left =
            Math.random() * 95 + "%";

        particle.style.animationDelay =
            Math.random() * 4 + "s";

        if (effect === "snow") {

            particle.textContent =
                symbols[
                    Math.floor(Math.random() * symbols.length)
                ];

            particle.style.fontSize =
                (12 + Math.random() * 15) + "px";

            particle.style.animationDuration =
                (4 + Math.random() * 5) + "s";

        } else if (effect === "gold") {

            particle.textContent =
                symbols[
                    Math.floor(Math.random() * symbols.length)
                ];

            particle.style.top =
                Math.random() * 90 + "%";

        } else if (
            effect === "bokeh" ||
            effect === "gradient"
        ) {

            particle.style.top =
                Math.random() * 90 + "%";

            particle.style.animationDelay =
                Math.random() * 3 + "s";
        }

        cardEffects.appendChild(particle);
    }
}

if (backgroundSelect) {
    backgroundSelect.addEventListener("change", function () {
        applyCardEffect(this.value);
    });
}

// =====================================
// DECORATION RESIZING
// =====================================

const decorationSize =
    document.getElementById("decoration-size");

const decorationSizeValue =
    document.getElementById("decoration-size-value");

let resizeBefore = null;

if (decorationSize) {

    decorationSize.addEventListener("pointerdown", function () {

        if (selectedDecoration) {
            resizeBefore = cardDecorations.innerHTML;
        }
    });

    decorationSize.addEventListener("keydown", function () {

        if (selectedDecoration && resizeBefore === null) {
            resizeBefore = cardDecorations.innerHTML;
        }
    });

    decorationSize.addEventListener("input", function () {

        if (selectedDecoration) {
            selectedDecoration.style.fontSize =
                this.value + "px";
        }

        if (decorationSizeValue) {
            decorationSizeValue.textContent =
                this.value + "px";
        }
    });

    decorationSize.addEventListener("change", function () {

        if (
            selectedDecoration &&
            resizeBefore !== null &&
            resizeBefore !== cardDecorations.innerHTML
        ) {
            undoStack.push(resizeBefore);

            if (undoStack.length > 50) {
                undoStack.shift();
            }

            redoStack = [];
        }

        resizeBefore = null;
    });
}

// =====================================
// REMOVE SELECTED DECORATION
// =====================================

function removeSelectedDecoration() {

    if (!selectedDecoration) return;

    saveHistory();

    selectedDecoration.remove();

    selectedDecoration = null;
}

// =====================================
// CARD PREVIEW MODE
// =====================================

function previewCard() {

    const editorTools = document.getElementById("editor-tools");
    const previewButton = document.getElementById("preview-button");
    const editButton = document.getElementById("edit-button");

    if (editorTools) {
        editorTools.style.display = "none";
    }

    if (previewButton) {
        previewButton.hidden = true;
    }

    if (editButton) {
        editButton.hidden = false;
    }

    // Disable interaction with every decoration
    if (cardDecorations) {
        cardDecorations.querySelectorAll(".card-decoration").forEach(item => {
            item.style.setProperty("pointer-events", "none", "important");
        });
    }

    if (christmasCard) {
        christmasCard.style.pointerEvents = "none";
    }
}


function editCard() {

    const editorTools = document.getElementById("editor-tools");
    const previewButton = document.getElementById("preview-button");
    const editButton = document.getElementById("edit-button");

    if (editorTools) {
        editorTools.style.display = "block";
    }

    if (previewButton) {
        previewButton.hidden = false;
    }

    if (editButton) {
        editButton.hidden = true;
    }

    // Restore decoration interaction
    if (cardDecorations) {
        cardDecorations.querySelectorAll(".card-decoration").forEach(item => {
            item.style.removeProperty("pointer-events");
        });
    }

    if (christmasCard) {
        christmasCard.style.pointerEvents = "auto";
    }
}
// =====================================
// JINGLECARDS - DOWNLOAD AND SHARE
// =====================================

// =====================================
// IMPROVED CARD IMAGE GENERATION
// =====================================

async function generateCardImage() {

    const card = document.getElementById("christmas-card");

    if (!card) {
        alert("Card could not be found!");
        return null;
    }

    if (typeof html2canvas === "undefined") {
        alert("Image library is not loaded. Please refresh.");
        return null;
    }

    try {

        const canvas = await html2canvas(card, {

            scale: 3,

            useCORS: true,

            backgroundColor: null,

            logging: false,

            width: card.offsetWidth,

            height: card.offsetHeight,

            onclone: function (clonedDocument) {

                const clonedCard =
                    clonedDocument.getElementById("christmas-card");

                if (!clonedCard) return;

                // Preserve all card layers
                clonedCard.style.overflow = "hidden";

                const decorations =
                    clonedCard.querySelectorAll(".card-decoration");

                decorations.forEach(item => {

                    item.style.pointerEvents = "none";

                    item.style.animation = "none";

                    item.style.outline = "none";

                    item.style.filter =
                        "drop-shadow(0 3px 5px #0005)";
                });

                // Freeze visual effects for capture
                const effects =
                    clonedCard.querySelectorAll(
                        ".snowflake-effect, .sparkle-effect, .bokeh-effect, .aurora-effect"
                    );

                effects.forEach(item => {

                    item.style.animationPlayState = "paused";

                    item.style.opacity = "1";
                });

                // Hide editor selection styling
                const selected =
                    clonedCard.querySelector(".selected-decoration");

                if (selected) {
                    selected.classList.remove("selected-decoration");
                }
            }
        });

        return await new Promise(resolve => {
            canvas.toBlob(resolve, "image/png");
        });

    } catch (error) {

        console.error("Card export error:", error);

        alert("Unable to generate your Christmas card.");

        return null;
    }
}

// Download card image

// =====================================
// ANIMATED GIF DOWNLOAD
// =====================================

async function downloadCard() {
    const card = document.getElementById("christmas-card");

    if (!card || typeof GIF === "undefined" ||
        typeof html2canvas === "undefined") {
        alert("Required export libraries are not available.");
        return;
    }

    let workerURL = null;

    try {
        const response = await fetch(
            "https://cdnjs.cloudflare.com/ajax/libs/gif.js/0.2.0/gif.worker.js"
        );

        if (!response.ok) {
            throw new Error("GIF worker could not be loaded.");
        }

        const workerCode = await response.text();
        const workerBlob = new Blob(
            [workerCode],
            { type: "application/javascript" }
        );

        workerURL = URL.createObjectURL(workerBlob);

        const totalFrames = 20;
        const frameDelay = 150;
        const frameCanvases = [];

        // Capture each frame with consistent dimensions
        for (let i = 0; i < totalFrames; i++) {
            const elapsed = (i * frameDelay) / 1000;

            const canvas = await html2canvas(card, {
                scale: 1,
                useCORS: true,
                backgroundColor: null,
                logging: false,
                width: card.offsetWidth,
                height: card.offsetHeight,

                onclone: function (clonedDocument) {
                    const clonedCard =
                        clonedDocument.getElementById("christmas-card");

                    if (!clonedCard) return;

                    clonedCard.style.width = card.offsetWidth + "px";
                    clonedCard.style.height = card.offsetHeight + "px";
                    clonedCard.style.overflow = "hidden";

                    // Preserve decoration layer
                    const decorationLayer =
                        clonedCard.querySelector("#card-decorations");

                    if (decorationLayer) {
                        decorationLayer.style.zIndex = "2";
                    }

                    clonedCard.querySelectorAll(".card-decoration")
                        .forEach(item => {
                            item.style.pointerEvents = "none";
                            item.classList.remove("selected-decoration");
                        });

                    // Preserve and advance animated effects
                    const effectLayer =
                        clonedCard.querySelector("#card-effects");

                    if (effectLayer) {
                        effectLayer.style.zIndex = "1";

                        effectLayer.querySelectorAll("*").forEach(item => {
                            const styles =
                                clonedDocument.defaultView.getComputedStyle(item);

                            const originalDelay =
                                parseFloat(styles.animationDelay) || 0;

                            item.style.animationPlayState = "running";
                            item.style.animationDelay =
                                (originalDelay - elapsed) + "s";
                        });
                    }
                }
            });

            frameCanvases.push(canvas);

            await new Promise(resolve =>
                setTimeout(resolve, frameDelay)
            );
        }

        // Use the exact captured dimensions
        const firstFrame = frameCanvases[0];

        const gif = new GIF({
            workers: 2,
            quality: 8,
            workerScript: workerURL,
            width: firstFrame.width,
            height: firstFrame.height
        });

        frameCanvases.forEach(canvas => {
            gif.addFrame(canvas, {
                delay: frameDelay,
                copy: true
            });
        });

        gif.on("finished", blob => {
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "My-Christmas-Card.gif";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(url);
                URL.revokeObjectURL(workerURL);
            }, 5000);
        });

        gif.on("abort", () => {
            URL.revokeObjectURL(workerURL);
            alert("GIF generation was cancelled.");
        });

        gif.render();

    } catch (error) {
        console.error("GIF export error:", error);

        if (workerURL) {
            URL.revokeObjectURL(workerURL);
        }

        alert("Unable to generate your animated card. Please try again.");
    }
}

            
// Open share panel

function shareCard() {

    const panel = document.getElementById("share-panel");

    if (panel) {
        panel.hidden = false;
    }
}


// Close share panel

function closeSharePanel() {

    const panel = document.getElementById("share-panel");

    if (panel) {
        panel.hidden = true;
    }
}


// WhatsApp sharing

async function shareWhatsApp() {

    await downloadCard();

    const message = encodeURIComponent(
        "🎄 Merry Christmas! Here's a Christmas card I created with JingleCards!"
    );

    window.open(
        "https://wa.me/?text=" + message,
        "_blank"
    );
}


// Email sharing

async function shareEmail() {

    await downloadCard();

    const subject = encodeURIComponent(
        "My Christmas Greeting Card 🎄"
    );

    const body = encodeURIComponent(
        "Merry Christmas!\n\nI created this special Christmas card with JingleCards.\n\nPlease find the downloaded card image attached."
    );

    window.location.href =
        "mailto:?subject=" + subject + "&body=" + body;
}


// Telegram sharing

async function shareTelegram() {

    await downloadCard();

    const message = encodeURIComponent(
        "🎄 Merry Christmas! Check out my Christmas card created with JingleCards!"
    );

    window.open(
        "https://t.me/share/url?url=&text=" + message,
        "_blank"
    );
}


// More sharing options

async function shareMore() {

    const blob = await generateCardImage();

    if (!blob) return;

    const file = new File(
        [blob],
        "My-Christmas-Card.png",
        { type: "image/png" }
    );

    if (
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
    ) {

        try {

            await navigator.share({
                title: "My Christmas Card",
                text: "Merry Christmas! 🎄",
                files: [file]
            });

        } catch (error) {

            if (error.name !== "AbortError") {
                console.error("Sharing failed:", error);
                alert("Sharing was unsuccessful. Please download your card instead.");
            }

        }

    } else {

        alert("Direct image sharing is not supported here. Your card will be downloaded instead.");

        await downloadCard();
    }
}
