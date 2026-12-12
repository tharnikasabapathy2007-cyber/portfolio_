
document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuButton = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", function () {
            navLinks.classList.toggle("open");

            const isOpen = navLinks.classList.contains("open");
            menuButton.textContent = isOpen ? "✕" : "☰";
            menuButton.setAttribute("aria-expanded", isOpen);
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
                menuButton.textContent = "☰";
                menuButton.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Active navigation link
    const currentPage = location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    // Dark and light theme
    const themeButton = document.getElementById("themeToggle");

    if (localStorage.getItem("tharnika-theme") === "light") {
        document.body.classList.add("light");
    }

    function updateThemeIcon() {
        if (themeButton) {
            themeButton.textContent =
                document.body.classList.contains("light") ? "☾" : "☼";
        }
    }

    updateThemeIcon();

    if (themeButton) {
        themeButton.addEventListener("click", function () {
            document.body.classList.toggle("light");

            const theme = document.body.classList.contains("light")
                ? "light"
                : "dark";

            localStorage.setItem("tharnika-theme", theme);
            updateThemeIcon();
        });
    }

    // Scroll progress
    const progressBar = document.getElementById("progressBar");

    function updateProgress() {
        const scrollable =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollable > 0
            ? (window.scrollY / scrollable) * 100
            : 0;

        if (progressBar) {
            progressBar.style.width = progress + "%";
        }
    }

    window.addEventListener("scroll", updateProgress);
    updateProgress();

    // Back to top
    const backTop = document.getElementById("backTop");

    window.addEventListener("scroll", function () {
        if (backTop) {
            backTop.classList.toggle("show", window.scrollY > 420);
        }
    });

    if (backTop) {
        backTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Scroll reveal animation
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("revealed");
        });
    }

    // Typing animation
    const typingText = document.getElementById("typingText");

    if (typingText) {
        const words = [
            "Data Analytics",
            "Web Development",
            "Artificial Intelligence",
            "Creative Problem Solving"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];

            typingText.textContent =
                currentWord.substring(0, charIndex);

            if (!deleting && charIndex < currentWord.length) {
                charIndex++;
            } else if (deleting && charIndex > 0) {
                charIndex--;
            } else if (!deleting) {
                deleting = true;
                setTimeout(typeEffect, 1000);
                return;
            } else {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }

            setTimeout(typeEffect, deleting ? 45 : 85);
        }

        typeEffect();
    }

    // Contact form validation
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const subject = document.getElementById("subject");
            const message = document.getElementById("message");
            const status = document.getElementById("formStatus");

            if (name.value.trim().length < 2) {
                status.textContent = "Please enter a valid name.";
                name.focus();
                return;
            }

            if (!email.validity.valid || !email.value.trim()) {
                status.textContent = "Please enter a valid email.";
                email.focus();
                return;
            }

            if (subject.value.trim().length < 3) {
                status.textContent = "Please enter a subject.";
                subject.focus();
                return;
            }

            if (message.value.trim().length < 10) {
                status.textContent = "Please enter a longer message.";
                message.focus();
                return;
            }

            status.textContent =
                "Your details are valid. The message has not been sent because no email service is connected.";

            contactForm.reset();
        });
    }

    // Current year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
