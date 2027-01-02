/* =====================================
   HELPINGHANDS - UTILITY FUNCTIONS
===================================== */

// Format date into DD/MM/YYYY
function formatDate(date) {
    const formattedDate = new Date(date);

    return formattedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
}


// Show a message when no data is available
function showEmptyMessage(element, message) {
    if (!element) return;

    element.textContent = message;
    element.style.display = "block";
}


// Hide an element
function hideElement(element) {
    if (!element) return;

    element.style.display = "none";
}


// Show an element
function showElement(element) {
    if (!element) return;

    element.style.display = "block";
}


// Validate email address
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}


// Scroll smoothly to a section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }
}