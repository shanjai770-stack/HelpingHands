
/* =====================================
   HelpingHands - Main Application
   ===================================== */

// Show toast notification
function showToast(message, type = "success") {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast show ${type}`;

    // Clear previous timer
    if (window.toastTimer) {
        clearTimeout(window.toastTimer);
    }

    // Hide after 4 seconds
    window.toastTimer = setTimeout(() => {
        toast.className = "toast";
    }, 4000);
}


// Theme toggle
function setupThemeToggle() {
    const themeButton = document.getElementById("theme-toggle");

    if (!themeButton) return;

    themeButton.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");

        themeButton.textContent = isDark
            ? "Light Mode"
            : "Dark Mode";
    });
}


// Display friendly error messages
function showError(error, message = "Something went wrong. Please try again.") {
    console.error("HelpingHands error:", error);
    showToast(message, "error");
}


// Application initialization
document.addEventListener("DOMContentLoaded", () => {
    setupThemeToggle();

    console.log("HelpingHands application initialized.");
});
