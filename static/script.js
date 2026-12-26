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
// APPLY THEME
// =====================================

function applyTheme() {
    const selectedTheme =
        localStorage.getItem("selectedTheme") || "classic";

    const design = themeDesigns[selectedTheme];

    const card =
        document.getElementById("christmas-card");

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

const titleInput =
    document.getElementById("title-input");

const cardTitle =
    document.getElementById("card-title");

if (titleInput && cardTitle) {
    titleInput.addEventListener("input", function () {
        cardTitle.textContent =
            this.value || "Merry Christmas";
    });
}

const messageInput =
    document.getElementById("message-input");

const signatureInput =
    document.getElementById("signature-input");

const cardMessage =
    document.getElementById("card-message");

const cardSignature =
    document.getElementById("card-signature");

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

const fontSelect =
    document.getElementById("font-select");

const christmasCard =
    document.getElementById("christmas-card");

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
        if (boundDecorations.has(item)) return;

        boundDecorations.add(item);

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
    if (!cardDecorations || !christmasCard) return;

    saveHistory();

    const item = document.createElement("span");

    item.textContent = decoration;
    item.className = "card-decoration";

    item.style.position = "absolute";
    item.style.fontSize = "35px";
    item.style.display = "inline-block";
    item.style.visibility = "visible";
    item.style.opacity = "1";
    item.style.pointerEvents = "auto";
    item.style.touchAction = "none";
    item.style.cursor = "grab";
    item.style.zIndex = "2";

    const index = cardDecorations.children.length;

    const left = 12 + ((index * 19) % 75);
    const top = 12 + ((index * 23) % 75);

    item.style.left = left + "%";
    item.style.top = top + "%";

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
// APPLY SELECTED THEME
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
                symbols[Math.floor(Math.random() * symbols.length)];

            particle.style.fontSize =
                (12 + Math.random() * 15) + "px";

            particle.style.animationDuration =
                (4 + Math.random() * 5) + "s";

        } else if (effect === "gold") {
            particle.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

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
        if (selectedDecoration && cardDecorations) {
            resizeBefore = cardDecorations.innerHTML;
        }
    });

    decorationSize.addEventListener("keydown", function () {
        if (
            selectedDecoration &&
            cardDecorations &&
            resizeBefore === null
        ) {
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
            cardDecorations.innerHTML !== resizeBefore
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
// PREVIEW MODE
// =====================================

function previewCard() {
    const editorTools =
        document.getElementById("editor-tools");

    const previewButton =
        document.getElementById("preview-button");

    const editButton =
        document.getElementById("edit-button");

    if (editorTools) editorTools.style.display = "none";
    if (previewButton) previewButton.hidden = true;
    if (editButton) editButton.hidden = false;

    if (cardDecorations) {
        cardDecorations.querySelectorAll(".card-decoration")
            .forEach(item => {
                item.style.setProperty(
                    "pointer-events",
                    "none",
                    "important"
                );
            });
    }

    if (christmasCard) {
        christmasCard.style.pointerEvents = "none";
    }
}


// =====================================
// EDIT MODE
// =====================================

function editCard() {
    const editorTools =
        document.getElementById("editor-tools");

    const previewButton =
        document.getElementById("preview-button");

    const editButton =
        document.getElementById("edit-button");

    if (editorTools) editorTools.style.display = "block";
    if (previewButton) previewButton.hidden = false;
    if (editButton) editButton.hidden = true;

    if (cardDecorations) {
        cardDecorations.querySelectorAll(".card-decoration")
            .forEach(item => {
                item.style.removeProperty("pointer-events");
            });
    }

    if (christmasCard) {
        christmasCard.style.pointerEvents = "auto";
    }
}


// =====================================
// EXPORT HELPERS
// =====================================

function prepareExportClone(clonedDocument) {
    const clonedCard =
        clonedDocument.getElementById("christmas-card");

    if (!clonedCard) return;

    clonedCard.style.overflow = "hidden";
    clonedCard.style.position = "relative";

    const selectedTheme =
        localStorage.getItem("selectedTheme") || "classic";

    const design = themeDesigns[selectedTheme];

    if (design) {
        clonedCard.style.background =
            `linear-gradient(145deg, ${design[0]}, ${design[1]})`;
    }

    const decorationLayer =
        clonedCard.querySelector("#card-decorations");

    if (decorationLayer) {
        decorationLayer.style.position = "absolute";
        decorationLayer.style.inset = "0";
        decorationLayer.style.width = "100%";
        decorationLayer.style.height = "100%";
        decorationLayer.style.zIndex = "2";
        decorationLayer.style.display = "block";
        decorationLayer.style.visibility = "visible";
        decorationLayer.style.opacity = "1";
        decorationLayer.style.pointerEvents = "none";
    }

    const decorations =
        clonedCard.querySelectorAll(".card-decoration");

    decorations.forEach(function (item) {
        item.classList.remove("selected-decoration");

        item.style.position = "absolute";
        item.style.display = "inline-block";
        item.style.visibility = "visible";
        item.style.opacity = "1";
        item.style.pointerEvents = "none";
        item.style.animation = "none";
        item.style.outline = "none";
        item.style.zIndex = "2";

        if (!item.style.left) {
            item.style.left = "50%";
        }

        if (!item.style.top) {
            item.style.top = "50%";
        }
    });

    const effectLayer =
        clonedCard.querySelector("#card-effects");

    if (effectLayer) {
        effectLayer.style.position = "absolute";
        effectLayer.style.inset = "0";
        effectLayer.style.zIndex = "1";
        effectLayer.style.display = "block";
        effectLayer.style.visibility = "visible";
    }
}


// =====================================
// GENERATE PNG IMAGE
// =====================================

async function generateCardImage() {
    const card =
        document.getElementById("christmas-card");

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
                prepareExportClone(clonedDocument);

                const effects =
                    clonedDocument.getElementById("card-effects");

                if (effects) {
                    const snowflakes =
                        effects.querySelectorAll(".snowflake-effect");

                    snowflakes.forEach((item, index) => {
                        item.style.animation = "none";
                        item.style.opacity = "1";
                        item.style.transform = "none";
                        item.style.top =
                            (index * 37 % 85) + "%";
                    });
                }
            }
        });

        return await new Promise(resolve => {
            canvas.toBlob(resolve, "image/png");
        });

    } catch (error) {
        console.error("PNG export error:", error);

        alert("Unable to generate your Christmas card.");

        return null;
    }
}


// =====================================
// DOWNLOAD PNG
// =====================================

async function downloadPNG() {
    const blob = await generateCardImage();

    if (!blob) return;

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "My-Christmas-Card.png";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 5000);
}


// =====================================
// DRAW ANIMATED EFFECTS FOR GIF
// =====================================

function drawAnimatedEffects(
    ctx,
    particles,
    effect,
    elapsed,
    scale,
    width,
    height
) {
    ctx.save();

    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.clip();

    particles.forEach(p => {
        const phase =
            ((elapsed / 1000 - p.delay) % p.duration + p.duration)
            % p.duration;

        const progress = phase / p.duration;

        const x = p.x * scale;
        const y = p.y * scale;

        if (effect === "snow") {
            const travel =
                progress * (height + 60 * scale);

            const opacity = progress < 0.15
                ? progress / 0.15 * 0.9
                : 0.9 * (1 - (progress - 0.15) / 0.85);

            ctx.save();

            ctx.globalAlpha = Math.max(0, opacity);
            ctx.translate(x, -30 * scale + travel);
            ctx.rotate(progress * Math.PI * 2);
            ctx.fillStyle = "white";
            ctx.font = `${p.size * scale}px Georgia`;

            ctx.fillText(p.symbol, 0, 0);

            ctx.restore();
        }

        if (effect === "gold") {
            const wave =
                (1 - Math.cos(progress * Math.PI * 2)) / 2;

            const opacity = 0.15 + 0.85 * wave;
            const size = p.size * scale * (0.5 + 0.9 * wave);

            ctx.save();

            ctx.globalAlpha = opacity;
            ctx.fillStyle = "#ffe69a";
            ctx.shadowColor = "#ffe69a";
            ctx.shadowBlur = 12 * scale;
            ctx.font = `${size}px Georgia`;

            ctx.fillText(p.symbol, x, y);

            ctx.restore();
        }

        if (effect === "bokeh") {
            const alternate =
                (1 - Math.cos(progress * Math.PI * 2)) / 2;

            const radius =
                13 * scale / 2 * (0.6 + alternate * 0.9);

            ctx.save();

            ctx.globalAlpha = 0.2 + alternate * 0.7;
            ctx.fillStyle = "#fff1b8";
            ctx.shadowColor = "#ffe9a0";
            ctx.shadowBlur = 15 * scale;

            ctx.beginPath();

            ctx.arc(
                x + 6.5 * scale,
                y + 6.5 * scale,
                radius,
                0,
                Math.PI * 2
            );

            ctx.fill();

            ctx.restore();
        }

        if (effect === "gradient") {
            const alternate =
                (1 - Math.cos(progress * Math.PI * 2)) / 2;

            ctx.save();

            ctx.globalAlpha = 0.1 + alternate * 0.7;
            ctx.fillStyle = "#d9f5ff";
            ctx.shadowColor = "#b9eaff";
            ctx.shadowBlur = 15 * scale;

            ctx.translate(
                x + (alternate * 40 - 20) * scale,
                y
            );

            ctx.beginPath();

            ctx.ellipse(
                45 * scale,
                1.5 * scale,
                45 * scale,
                1.5 * scale,
                0,
                0,
                Math.PI * 2
            );

            ctx.fill();

            ctx.restore();
        }
    });

    ctx.restore();
}


// =====================================
// DOWNLOAD ANIMATED GIF
// =====================================

async function downloadCard() {
    const card =
        document.getElementById("christmas-card");

    const effectLayer =
        document.getElementById("card-effects");

    const backgroundSelect =
        document.getElementById("background-select");

    if (!card || typeof GIF === "undefined") {
        alert("Required export libraries are not available.");
        return;
    }

    let workerURL = null;
    let gifURL = null;

    try {
        const effect =
            backgroundSelect?.value || "default";

        const particles = Array.from(
            effectLayer?.children || []
        ).map(particle => {
            const style = getComputedStyle(particle);

            function position(value, total, fallback) {
                if (!value || value === "auto") return fallback;

                return value.includes("%")
                    ? parseFloat(value) / 100 * total
                    : parseFloat(value);
            }

            return {
                x: position(
                    particle.style.left,
                    card.offsetWidth,
                    0
                ),

                y: position(
                    particle.style.top || style.top,
                    card.offsetHeight,
                    -30
                ),

                delay:
                    parseFloat(style.animationDelay) || 0,

                duration:
                    parseFloat(style.animationDuration) || 2,

                size:
                    parseFloat(style.fontSize) || 16,

                symbol: particle.textContent
            };
        });

        const baseCanvas = await html2canvas(card, {
            scale: 3,
            useCORS: true,
            backgroundColor: null,
            logging: false,

            onclone: function (clonedDocument) {
                prepareExportClone(clonedDocument);

                const clonedEffects =
                    clonedDocument.getElementById("card-effects");

                if (clonedEffects) {
                    clonedEffects.style.display = "none";
                }
            }
        });

        const canvas = document.createElement("canvas");

        canvas.width = baseCanvas.width;
        canvas.height = baseCanvas.height;

        const ctx = canvas.getContext("2d");

        const scale =
            canvas.width / card.offsetWidth;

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

        const gif = new GIF({
            workers: 2,
            quality: 8,
            workerScript: workerURL,
            width: canvas.width,
            height: canvas.height
        });

        for (let i = 0; i < 18; i++) {
            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

            ctx.drawImage(baseCanvas, 0, 0);

            drawAnimatedEffects(
                ctx,
                particles,
                effect,
                i * 150,
                scale,
                canvas.width,
                canvas.height
            );

            gif.addFrame(canvas, {
                delay: 150,
                copy: true
            });
        }

        gif.on("finished", function (blob) {
            gifURL = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = gifURL;
            link.download = "My-Christmas-Card.gif";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(gifURL);

                if (workerURL) {
                    URL.revokeObjectURL(workerURL);
                }
            }, 5000);
        });

        gif.on("abort", function () {
            alert("GIF generation was cancelled.");

            if (workerURL) {
                URL.revokeObjectURL(workerURL);
            }
        });

        gif.render();

    } catch (error) {
        console.error("GIF export error:", error);

        if (workerURL) {
            URL.revokeObjectURL(workerURL);
        }

        if (gifURL) {
            URL.revokeObjectURL(gifURL);
        }

        alert(
            "Unable to generate your animated card. Please try again."
        );
    }
}


// =====================================
// SHARE PANEL
// =====================================

function shareCard() {
    const panel =
        document.getElementById("share-panel");

    if (panel) {
        panel.hidden = false;
    }
}

function closeSharePanel() {
    const panel =
        document.getElementById("share-panel");

    if (panel) {
        panel.hidden = true;
    }
}


// =====================================
// WHATSAPP SHARING
// =====================================

async function shareWhatsApp() {
    await downloadPNG();

    const message = encodeURIComponent(
        "🎄 Merry Christmas! Here's a Christmas card I created with JingleCards!"
    );

    window.open(
        "https://wa.me/?text=" + message,
        "_blank"
    );
}


// =====================================
// EMAIL SHARING
// =====================================

async function shareEmail() {
    await downloadPNG();

    const subject = encodeURIComponent(
        "My Christmas Greeting Card 🎄"
    );

    const body = encodeURIComponent(
        "Merry Christmas!\n\nI created this special Christmas card with JingleCards.\n\nPlease attach the downloaded card image."
    );

    window.location.href =
        "mailto:?subject=" + subject + "&body=" + body;
}


// =====================================
// TELEGRAM SHARING
// =====================================

async function shareTelegram() {
    await downloadPNG();

    const message = encodeURIComponent(
        "🎄 Merry Christmas! Check out my Christmas card created with JingleCards!"
    );

    window.open(
        "https://t.me/share/url?url=&text=" + message,
        "_blank"
    );
}


// =====================================
// MORE SHARING OPTIONS
// =====================================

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

                alert(
                    "Sharing was unsuccessful. Please download your card instead."
                );
            }
        }

    } else {
        alert(
            "Direct image sharing is not supported here. Your card will be downloaded instead."
        );

        await downloadPNG();
    }
}
// FONT SIZE CONTROL
const textSizeSelect = document.getElementById("text-size-select");

if (textSizeSelect) {
    textSizeSelect.addEventListener("change", function () {
        const size = this.value;

        document.getElementById("card-title").style.fontSize = size + "px";
        document.getElementById("card-message").style.fontSize = size + "px";
        document.getElementById("card-signature").style.fontSize = size + "px";
    });
}
