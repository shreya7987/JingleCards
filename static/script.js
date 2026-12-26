// =====================================
// JINGLECARDS - MAIN JAVASCRIPT
// =====================================

// Theme selection

function chooseTheme(theme) {
    localStorage.setItem("selectedTheme", theme);
    window.location.href = "/create";
}
