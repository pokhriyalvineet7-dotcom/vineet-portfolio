
// VINEET - Website Interactions

document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (!navbar || !navLinks) return;

    // Create mobile menu button
    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.type = "button";
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-label", "Open navigation menu");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", "main-navigation");

    navLinks.id = "main-navigation";

    // Insert button after logo
    navbar.insertBefore(menuButton, navLinks);

    // Toggle mobile navigation
    menuButton.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("is-open");

        menuButton.innerHTML = isOpen ? "✕" : "☰";

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after selecting a link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("is-open");

            menuButton.innerHTML = "☰";

            menuButton.setAttribute("aria-expanded", "false");

        });

    });

    // Close menu with Escape key
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navLinks.classList.remove("is-open");

            menuButton.innerHTML = "☰";

            menuButton.setAttribute("aria-expanded", "false");

        }

    });

});
