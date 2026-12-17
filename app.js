/* ==========================================
   1. DYNAMIC TYPING TEXT
========================================== */

const words = [
    "Jaweria Jamil",
    "MERN Stack Developer",
    "Web Developer"
];

let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

const textElement = document.querySelector(".dynamic-text");

function typeEffect() {
    if (!textElement) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {
        letterIndex--;
    } else {
        letterIndex++;
    }

    textElement.textContent = currentWord.substring(0, letterIndex);

    if (!isDeleting && letterIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1200);
        return;
    }

    if (isDeleting && letterIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, isDeleting ? 60 : 100);
}

if (textElement) {
    typeEffect();
}


/* ==========================================
   2. CUSTOM LAVENDER CURSOR
========================================== */

const cursor = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");

let mouseX = 0;
let mouseY = 0;
let posX = 0;
let posY = 0;

const hasFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (cursor && dot && hasFinePointer) {

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        dot.style.left = mouseX + "px";
        dot.style.top = mouseY + "px";
    });

    function animateCursor() {
        posX += (mouseX - posX) * 0.1;
        posY += (mouseY - posY) * 0.1;

        cursor.style.left = posX + "px";
        cursor.style.top = posY + "px";

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Cursor glow effect on interactive elements
    const interactiveElements = document.querySelectorAll(
        "a, button, input, textarea"
    );

    interactiveElements.forEach((element) => {

        element.addEventListener("mouseenter", () => {
            cursor.style.width = "105px";
            cursor.style.height = "105px";
        });

        element.addEventListener("mouseleave", () => {
            cursor.style.width = "80px";
            cursor.style.height = "80px";
        });

    });
}


/* ==========================================
   3. SCROLL REVEAL ANIMATIONS
========================================== */

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");

                    // Observe only until the element appears
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("show");
    });

}


/* ==========================================
   4. SCROLL PROGRESS BAR
========================================== */

const progressBar = document.getElementById("scroll-progress");

function updateScrollProgress() {

    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
        ? (window.scrollY / scrollHeight) * 100
        : 0;

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

}

window.addEventListener("scroll", updateScrollProgress, {
    passive: true
});

updateScrollProgress();


/* ==========================================
   5. BACK TO TOP BUTTON
========================================== */

const backToTop = document.getElementById("back-to-top");

function updateBackToTop() {

    if (backToTop) {
        backToTop.classList.toggle(
            "visible",
            window.scrollY > 420
        );
    }

}

window.addEventListener("scroll", updateBackToTop, {
    passive: true
});

updateBackToTop();

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* ==========================================
   6. ACTIVE NAVBAR LINK
========================================== */

const navLinks = document.querySelectorAll(".nav");

const sections = document.querySelectorAll(
    "#home, #about, #skills, #education, #project, #contact"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const sectionId = entry.target.id;

                    navLinks.forEach((link) => {

                        const isActive =
                            link.getAttribute("href") === `#${sectionId}`;

                        link.classList.toggle("active", isActive);

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });

}


/* ==========================================
   7. CONTACT FORM - FORMSUBMIT
========================================== */

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        const originalButtonText = submitButton
            ? submitButton.textContent
            : "";

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        formMessage.textContent = "";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Message could not be sent.");
            }

            formMessage.textContent = "Message sent successfully! 💜";
            formMessage.style.color = "#CC5CD8";

            contactForm.reset();

            setTimeout(() => {
                formMessage.textContent = "";
            }, 3000);

        } catch (error) {

            formMessage.textContent =
                "Something went wrong. Please try again.";

            formMessage.style.color = "red";

            console.error("Contact form error:", error);

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }

        }

    });

}



/* Close mobile/tablet navbar with a smooth animation */
const navbarMenu = document.getElementById("navbar-default");
const navbarToggle = document.querySelector(
    '[data-collapse-toggle="navbar-default"]'
);

if (navbarMenu && navbarToggle) {
    navbarMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", (event) => {
            if (window.innerWidth <= 1024) {
                event.preventDefault();

                const targetId = link.getAttribute("href");

                // Close navbar
                navbarMenu.classList.add("hidden");
                navbarToggle.setAttribute("aria-expanded", "false");

                // Scroll to selected section smoothly
                if (targetId && targetId.startsWith("#")) {
                    const target = document.querySelector(targetId);

                    if (target) {
                        setTimeout(() => {
                            target.scrollIntoView({
                                behavior: "smooth",
                                block: "start"
                            });

                            // Keep section visible below fixed navbar
                            target.style.scrollMarginTop = "85px";
                        }, 100);
                    }
                }
            }
        });
    });
}



/* =========================================
   CHATBOT ELEMENTS
========================================= */

const chatbotToggle = document.getElementById("chatbotToggle");
const chatbotContainer = document.getElementById("chatbotContainer");
const chatbotClose = document.getElementById("chatbotClose");

const chatbotMessages = document.getElementById("chatbotMessages");
const chatbotForm = document.getElementById("chatbotForm");
const chatbotInput = document.getElementById("chatbotInput");


/* =========================================
   OPEN CHATBOT
========================================= */

if (chatbotToggle && chatbotContainer) {

    chatbotToggle.addEventListener("click", () => {

        chatbotContainer.classList.toggle("active");

    });

}


/* =========================================
   CLOSE CHATBOT
========================================= */

if (chatbotClose && chatbotContainer) {

    chatbotClose.addEventListener("click", () => {

        chatbotContainer.classList.remove("active");

    });

}


/* =========================================
   ADD MESSAGE
========================================= */

function addChatMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add(
        sender === "user" ? "user-message" : "bot-message"
    );

    messageDiv.textContent = message;

    chatbotMessages.appendChild(messageDiv);

    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

}


/* =========================================
   BOT REPLY FUNCTION
========================================= */

function getBotReply(message) {

    message = message.toLowerCase().trim();

    // Greetings
    if (/^(hi|hello|hey|assalamualaikum)\b/.test(message)) {

        return "Hello! 👋 Welcome to Jaweria's portfolio. How can I help you?";

    }

    // About
    else if (
        message.includes("about") ||
        message.includes("who are you") ||
        message.includes("jaweria")
    ) {

        return "Jaweria Jamil is a Mern Stack Developer passionate about creating attractive and user-friendly websites. 💜";

    }

    // Skills
    else if (
        message.includes("skill") ||
        message.includes("technology") ||
        message.includes("tech stack")
    ) {

        return "Jaweria's skills include HTML, CSS, JavaScript, Tailwind CSS, Reactjs, Firebase, Nodejs, Expressjs, and Mongodb.";

    }

    // Projects
    else if (
        message.includes("project") ||
        message.includes("portfolio")
    ) {

        return "Jaweria has developed several projects, including Velora Chat App, Sahulat App, E-commerce Websites, QuickServe, DynamicCV Builder, Scentora and more.";

    }

    // Velora
    else if (message.includes("velora")) {

        return "Velora is a real-time chat application featuring messaging, image/video sharing, voice notes, group chats, statuses and online/offline indicators. 💜";

    }

    // QuickServe
    else if (message.includes("quickserve")) {

        return "QuickServe is a home services application that connects users with services like plumbing, electrical work, cleaning and more.";

    }

    // DynamicCV
    else if (message.includes("dynamiccv")) {

        return "DynamicCV is a resume builder project that helps users create and download professional CVs.";

    }

    // Lavelle
    else if (message.includes("lavelle")) {

        return "Lavelle is an e-commerce project featuring fashion, electronics, home and beauty products, with cart and wishlist functionality.";

    }

    // Education
    else if (
        message.includes("education") ||
        message.includes("study") ||
        message.includes("course")
    ) {

        return "Jaweria is learning Web and App Development and continuously improving her frontend development skills.";

    }

    // Experience
    else if (message.includes("experience")) {

        return "Jaweria is building practical experience through frontend and backend projects, learning and development tasks.";

    }

    // React
    else if (message.includes("react")) {

        return "Jaweria works with React and is learning to build interactive user interfaces using reusable components and hooks.";

    }

    // Hiring
    else if (
        message.includes("hire") ||
        message.includes("freelance") ||
        message.includes("collaboration") ||
        message.includes("job")
    ) {

        return "For hiring or collaboration opportunities, you can contact Jaweria through her email: jaweriajamil357@gmail.com 💜";

    }

    // GitHub
    else if (message.includes("github")) {

        return "You can explore Jaweria's coding projects through the GitHub link available in her portfolio.";

    }

    // LinkedIn
    else if (message.includes("linkedin")) {

        return "You can connect with Jaweria on LinkedIn through the LinkedIn link available in her portfolio.";

    }

    // Contact
    else if (
        message.includes("contact") ||
        message.includes("email") ||
        message.includes("reach")
    ) {

        return "You can contact Jaweria at jaweriajamil357@gmail.com. Feel free to reach out! 💜";

    }

    // Thanks
    else if (message.includes("thank")) {

        return "You're welcome! 😊 Feel free to ask me anything else.";

    }

    // Goodbye
    else if (
        message.includes("bye") ||
        message.includes("goodbye")
    ) {

        return "Goodbye! Thanks for visiting Jaweria's portfolio. Have a lovely day! 💜";

    }

    // Default
    else {

        return "Thanks for your message! Jaweria will respond soon.😊";

    }

}


/* =========================================
   SEND MESSAGE
========================================= */

function sendChatMessage(message) {

    if (!message.trim() || !chatbotMessages) return;

    addChatMessage(message, "user");

    const typingDiv = document.createElement("div");

    typingDiv.classList.add("typing-message");
    typingDiv.textContent = "Typing...";

    chatbotMessages.appendChild(typingDiv);

    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    setTimeout(() => {

        typingDiv.remove();

        const reply = getBotReply(message);

        addChatMessage(reply, "bot");

    }, 700);

}


/* =========================================
   FORM SUBMISSION
========================================= */

if (chatbotForm && chatbotInput) {

    chatbotForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const message = chatbotInput.value.trim();

        if (!message) return;

        chatbotInput.value = "";

        sendChatMessage(message);

    });

}



// Circular Skills Progress Animation

const skillCircles = document.querySelectorAll(".circle-progress");

const circleObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        const circle = entry.target;
        const targetPercent = Number(circle.dataset.percent);
        const percentageText = circle.querySelector(".percentage");

        let currentPercent = 0;
        const duration = 1800;
        const startTime = performance.now();

        function animateCircle(currentTime) {

          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Smooth easing
          const easedProgress = 1 - Math.pow(1 - progress, 3);

          currentPercent = Math.round(targetPercent * easedProgress);

          const degrees = (currentPercent / 100) * 360;

          circle.style.setProperty("--progress", `${degrees}deg`);
          percentageText.textContent = `${currentPercent}%`;

          if (progress < 1) {
            requestAnimationFrame(animateCircle);
          }
        }

        requestAnimationFrame(animateCircle);

        observer.unobserve(circle);
      }

    });

  },
  {
    threshold: 0.3
  }
);

skillCircles.forEach((circle) => {
  circleObserver.observe(circle);
});
