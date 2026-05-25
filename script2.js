// =========================
// THEME TOGGLE
// =========================

const themeToggle =
    document.getElementById("themeToggle");

// =========================
// CHECK SAVED THEME
// =========================

const savedTheme =
    localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

    if (themeToggle) {
        themeToggle.textContent = "☀️";
    }

}

// =========================
// TOGGLE THEME
// =========================

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        // Toggle Class
        document.body.classList.toggle("light-mode");

        // Check Current Theme
        const isLightMode =
            document.body.classList.contains("light-mode");

        // Save Theme
        localStorage.setItem(
            "theme",
            isLightMode ? "light" : "dark"
        );

        // Change Button Icon
        themeToggle.textContent =
            isLightMode ? "☀️" : "🌙";

    });

}

// =========================
// SMOOTH ACTIVE NAVIGATION
// =========================

const navLinks =
    document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("mouseenter", () => {

        link.style.transition = "0.3s ease";

    });

});

// =========================
// FORM VALIDATION
// =========================

const contactForm =
    document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        const name =
            document.getElementById("name");

        const email =
            document.getElementById("email");

        const message =
            document.getElementById("message");

        // Simple Validation
        if (
            name.value.trim() === "" ||
            email.value.trim() === "" ||
            message.value.trim() === ""
        ) {

            alert(
                "Please fill in all required fields."
            );

            event.preventDefault();

        }

    });

}

// =========================
// SCROLL HEADER EFFECT
// =========================

window.addEventListener("scroll", () => {

    const header =
        document.querySelector(".header");

    if (window.scrollY > 50) {

        header.style.background =
            "rgba(0,0,0,0.55)";

    }
    else {

        header.style.background =
            "rgba(0,0,0,0.25)";

    }

});

// =========================
// ANIMATION ON LOAD
// =========================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

// Initial Opacity
document.body.style.opacity = "0";

document.body.style.transition =
    "opacity 0.5s ease";