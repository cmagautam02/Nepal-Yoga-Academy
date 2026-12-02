
/* =========================================================
   NEPAL YOGA ACADEMY
   JAVASCRIPT - INTERACTIONS & ANIMATIONS
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ==================== PRELOADER ==================== */

    const preloader = document.getElementById("preloader");

    function hidePreloader() {
        if (!preloader) return;

        preloader.classList.add("hide");

        // Remove from page after transition
        setTimeout(function () {
            preloader.style.display = "none";
        }, 900);
    }

    // Hide when all page resources have loaded
    if (document.readyState === "complete") {
        hidePreloader();
    } else {
        window.addEventListener("load", hidePreloader, {
            once: true
        });
    }

    // Safety fallback if an image takes too long
    setTimeout(hidePreloader, 4000);



    /* ==================== MOBILE NAVIGATION ==================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        function closeMenu() {
            menuToggle.classList.remove("active");
            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        }

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                closeMenu();
            });

        });

        // Close menu when clicking outside
        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                closeMenu();
            }

        });

        // Close menu with Escape key
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

    }



    /* ==================== STICKY HEADER ==================== */

    const header = document.getElementById("siteHeader");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();



    /* ==================== SCROLL PROGRESS ==================== */

    const progressBar = document.createElement("div");

    progressBar.className = "scroll-progress";

    document.body.appendChild(progressBar);

    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        let progress = 0;

        if (scrollHeight > 0) {
            progress = (scrollTop / scrollHeight) * 100;
        }

        progressBar.style.width = progress + "%";

    }

    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    updateScrollProgress();



    /* ==================== BACK TO TOP ==================== */

    const backToTop = document.getElementById("backToTop");

    function updateBackToTop() {

        if (!backToTop) return;

        if (window.scrollY > 450) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }



    /* ==================== FAQ ACCORDION ==================== */

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        if (!question || !answer) return;

        question.addEventListener("click", function () {

            const isAlreadyOpen = item.classList.contains("active");

            // Close all other questions
            faqItems.forEach(function (otherItem) {

                otherItem.classList.remove("active");

                const otherQuestion =
                    otherItem.querySelector(".faq-question");

                const otherAnswer =
                    otherItem.querySelector(".faq-answer");

                if (otherQuestion) {
                    otherQuestion.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

                if (otherAnswer) {
                    otherAnswer.style.maxHeight = null;
                }

            });

            // Open selected question
            if (!isAlreadyOpen) {

                item.classList.add("active");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

                answer.style.maxHeight =
                    answer.scrollHeight + "px";

            }

        });

    });



    /* ==================== SCROLL REVEAL ==================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".intro-image-area, " +
        ".intro-content, " +
        ".philosophy-item, " +
        ".course-card, " +
        ".experience-content, " +
        ".room-card, " +
        ".guruji-image, " +
        ".guruji-content, " +
        ".testimonial-card, " +
        ".faq-intro, " +
        ".faq-list, " +
        ".contact-content"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        // Fallback for older browsers
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }



    /* ==================== COURSE CARD INTERACTION ==================== */

    const courseCards = document.querySelectorAll(".course-card");

    courseCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            card.classList.add("card-hovered");
        });

        card.addEventListener("mouseleave", function () {
            card.classList.remove("card-hovered");
        });

    });



    /* ==================== IMAGE FALLBACK ==================== */

    const images = document.querySelectorAll("img");

    images.forEach(function (img) {

        img.addEventListener("error", function () {

            img.classList.add("image-unavailable");

            img.alt = "Image currently unavailable";

        });

    });



    /* ==================== COPYRIGHT YEAR ==================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }



    /* ==================== SMOOTH INTERNAL NAVIGATION ==================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });



    /* ==================== ACCESSIBILITY ==================== */

    // Make FAQ controls keyboard-friendly
    faqItems.forEach(function (item) {

        const question = item.querySelector(".faq-question");

        if (question) {
            question.setAttribute("type", "button");
        }

    });



    console.log(
        "Nepal Yoga Academy website successfully initialized."
    );

});
