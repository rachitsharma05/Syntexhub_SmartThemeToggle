/* =====================================================
   SmartThemeToggle
   Dark / Light Mode Toggle
   ===================================================== */

const themeToggle = document.getElementById("themeToggle");
const themeTitle = document.getElementById("themeTitle");
const themeDescription = document.getElementById("themeDescription");
const statusBadge = document.getElementById("statusBadge");
const logoIcon = document.querySelector(".logo-box i");
const sliderIcon = document.querySelector(".slider-icon");

/* =====================================================
   Apply Theme
   ===================================================== */

function applyTheme(theme) {

    if (theme === "light") {

        document.body.classList.add("light-mode");

        themeToggle.checked = true;

        themeTitle.textContent = "Light Mode Enabled";

        themeDescription.textContent =
            "Bright and clean interface designed for clarity, productivity and daytime browsing.";

        statusBadge.textContent = "☀️ Light Mode";

        logoIcon.className = "fas fa-sun";

        sliderIcon.className = "fas fa-sun slider-icon";

    } else {

        document.body.classList.remove("light-mode");

        themeToggle.checked = false;

        themeTitle.textContent = "Dark Mode Enabled";

        themeDescription.textContent =
            "Elegant dark appearance for comfortable viewing and reduced eye strain.";

        statusBadge.textContent = "🌙 Dark Mode";

        logoIcon.className = "fas fa-moon";

        sliderIcon.className = "fas fa-moon slider-icon";
    }

    localStorage.setItem("theme", theme);
}

/* =====================================================
   Load Saved Theme
   ===================================================== */

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    applyTheme(savedTheme);
} else {
    applyTheme("dark");
}

/* =====================================================
   Toggle Event
   ===================================================== */

themeToggle.addEventListener("change", () => {

    if (themeToggle.checked) {
        applyTheme("light");
    } else {
        applyTheme("dark");
    }

});

/* =====================================================
   Smooth Page Entrance
   ===================================================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {
        document.body.style.transition = "opacity 0.5s ease";
        document.body.style.opacity = "1";
    }, 100);

});

/* =====================================================
   Keyboard Shortcut
   Press "T" to Toggle Theme
   ===================================================== */

document.addEventListener("keydown", (event) => {

    if (
        event.key.toLowerCase() === "t" &&
        !event.target.matches("input, textarea")
    ) {

        themeToggle.checked = !themeToggle.checked;

        if (themeToggle.checked) {
            applyTheme("light");
        } else {
            applyTheme("dark");
        }
    }

});

/* =====================================================
   Console Message
   ===================================================== */

console.log(
    "%cSmartThemeToggle Loaded Successfully",
    "color:#60a5fa;font-size:16px;font-weight:bold;"
);