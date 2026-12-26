
// VINEET - Website Interactions

document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // MOBILE NAVIGATION
    // =========================================

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (navbar && navLinks) {

        const menuButton = document.createElement("button");

        menuButton.className = "menu-toggle";
        menuButton.type = "button";
        menuButton.innerHTML = "☰";
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-controls", "main-navigation");

        navLinks.id = "main-navigation";

        navbar.insertBefore(menuButton, navLinks);

        menuButton.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("is-open");

            menuButton.innerHTML = isOpen ? "✕" : "☰";

            menuButton.setAttribute("aria-expanded", String(isOpen));

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("is-open");
                menuButton.innerHTML = "☰";
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");

            });

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                navLinks.classList.remove("is-open");
                menuButton.innerHTML = "☰";
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");

            }

        });

    }


    // =========================================
    // PAGE-WIDE SCROLL ANIMATIONS
    // =========================================

    const animatedElements = document.querySelectorAll(`

        /* HERO / LANDING PAGE */
        .hero-content-panel,

        /* ABOUT */
        .about .section-heading,
        .about .about-content,

        /* SERVICES */
        .services .section-heading,
        .service-card,

        /* MY WORK / WEBSITE SHOWCASE */
        .work .section-heading,
        .project-card,

        /* WEBSITE PACKAGES */
        .packages .section-heading,
        .package-card,

        /* BENEFITS */
        .why-us .section-heading,
        .benefit,

        /* PROCESS */
        .process .section-heading,
        .process-card,

        /* CONTACT */
        .contact > .eyebrow,
        .contact h2,
        .contact .contact-intro,
        .contact .enquiry-form,

        /* FOOTER */
        .footer .logo,
        .footer p

    `);


    // Respect reduced-motion accessibility settings
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {

        animatedElements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;

    }


    // =========================================
    // ANIMATION STYLING
    // =========================================

    const animationStyles = document.createElement("style");

    animationStyles.textContent = `

        /* Initial hidden position */

        .hero-content-panel,
        .about .section-heading,
        .about .about-content,
        .services .section-heading,
        .service-card,
        .work .section-heading,
        .project-card,
        .packages .section-heading,
        .package-card,
        .why-us .section-heading,
        .benefit,
        .process .section-heading,
        .process-card,
        .contact > .eyebrow,
        .contact h2,
        .contact .contact-intro,
        .contact .enquiry-form,
        .footer .logo,
        .footer p {

            opacity: 0;
            transform: translateX(-42px);

            transition:
                opacity 850ms ease,
                transform 850ms cubic-bezier(0.22, 1, 0.36, 1);

        }


        /* Visible position */

        .hero-content-panel.is-visible,
        .about .section-heading.is-visible,
        .about .about-content.is-visible,
        .services .section-heading.is-visible,
        .service-card.is-visible,
        .work .section-heading.is-visible,
        .project-card.is-visible,
        .packages .section-heading.is-visible,
        .package-card.is-visible,
        .why-us .section-heading.is-visible,
        .benefit.is-visible,
        .process .section-heading.is-visible,
        .process-card.is-visible,
        .contact > .eyebrow.is-visible,
        .contact h2.is-visible,
        .contact .contact-intro.is-visible,
        .contact .enquiry-form.is-visible,
        .footer .logo.is-visible,
        .footer p.is-visible {

            opacity: 1;
            transform: translateX(0);

        }


        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {

            .hero-content-panel,
            .about .section-heading,
            .about .about-content,
            .services .section-heading,
            .service-card,
            .work .section-heading,
            .project-card,
            .packages .section-heading,
            .package-card,
            .why-us .section-heading,
            .benefit,
            .process .section-heading,
            .process-card,
            .contact > .eyebrow,
            .contact h2,
            .contact .contact-intro,
            .contact .enquiry-form,
            .footer .logo,
            .footer p {

                opacity: 1;
                transform: none;
                transition: none;

            }

        }

    `;

    document.head.appendChild(animationStyles);


    // =========================================
    // STAGGERED CARD ANIMATIONS
    // =========================================

    const cardGroups = [
        document.querySelectorAll(".service-card"),
        document.querySelectorAll(".project-card"),
        document.querySelectorAll(".package-card"),
        document.querySelectorAll(".benefit"),
        document.querySelectorAll(".process-card")
    ];

    cardGroups.forEach(group => {

        group.forEach((element, index) => {

            element.style.transitionDelay = `${index * 120}ms`;

        });

    });


    // =========================================
    // SCROLL DETECTION
    // =========================================

    if ("IntersectionObserver" in window) {

        const animationObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        animatedElements.forEach(element => {

            animationObserver.observe(element);

        });

    } else {

        animatedElements.forEach(element => {

            element.classList.add("is-visible");

        });

    }

});
