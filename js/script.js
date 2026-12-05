
/* =========================================
   BIRTHDAY SURPRISE WEBSITE
   Interactive animations and click effects
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. FLOATING HEARTS
    ===================================== */

    function createHeart() {
        const heart = document.createElement("div");
        const emojis = ["❤️", "💕", "💗", "💖", "🌸"];

        heart.className = "heart";
        heart.textContent = emojis[
            Math.floor(Math.random() * emojis.length)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";
        heart.style.animationDuration = (4 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 8500);
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setInterval(createHeart, 900);
    }


    /* =====================================
       2. CLICK SPARKLES
    ===================================== */

    function createSparkles(x, y) {
        const symbols = ["✨", "✦", "💖", "⭐", "💕"];

        for (let i = 0; i < 12; i++) {
            const sparkle = document.createElement("span");

            sparkle.className = "click-sparkle";
            sparkle.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            sparkle.style.left = x + "px";
            sparkle.style.top = y + "px";

            const angle = Math.random() * Math.PI * 2;
            const distance = 40 + Math.random() * 100;

            sparkle.style.setProperty("--move-x",
                Math.cos(angle) * distance + "px");

            sparkle.style.setProperty("--move-y",
                Math.sin(angle) * distance + "px");

            document.body.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 1000);
        }
    }

    document.addEventListener("click", (event) => {
        createSparkles(event.clientX, event.clientY);
    });


    /* =====================================
       3. CONFETTI CELEBRATION
    ===================================== */

    function launchConfetti(amount = 60) {
        const colors = [
            "#ff5ca8", "#ffd166", "#b879d8",
            "#ff8b6a", "#ffffff", "#f7a8d0"
        ];

        for (let i = 0; i < amount; i++) {
            const piece = document.createElement("div");

            piece.className = "confetti";
            piece.style.left = Math.random() * 100 + "vw";
            piece.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];

            piece.style.animationDuration =
                (2.5 + Math.random() * 2.5) + "s";

            piece.style.animationDelay = Math.random() * 0.8 + "s";

            document.body.appendChild(piece);

            setTimeout(() => piece.remove(), 6000);
        }
    }


    /* =====================================
       4. FIREWORKS
    ===================================== */

    function launchFireworks() {
        for (let i = 0; i < 7; i++) {
            setTimeout(() => {
                const firework = document.createElement("div");

                firework.className = "firework";
                firework.style.left = (10 + Math.random() * 80) + "vw";
                firework.style.top = (10 + Math.random() * 55) + "vh";

                document.body.appendChild(firework);

                setTimeout(() => firework.remove(), 1200);
            }, i * 250);
        }
    }


    /* =====================================
       5. ANIMATED ENVELOPE
    ===================================== */

    const envelope = document.querySelector(".envelope");

    if (envelope) {
        envelope.addEventListener("click", () => {
            envelope.classList.toggle("open");

            if (envelope.classList.contains("open")) {
                launchConfetti(20);
            }
        });
    }


    /* =====================================
       6. INTERACTIVE GIFT BOX
    ===================================== */

    const giftBtn = document.getElementById("giftBtn");
    const giftBox = document.querySelector(".gift-box");
    const finalMessage = document.getElementById("finalMessage");

    let giftOpened = false;

    function openGift() {
        if (giftOpened) return;

        giftOpened = true;

        if (giftBox) {
            giftBox.classList.add("open");
        }

        if (giftBtn) {
            giftBtn.style.display = "none";
        }

        if (finalMessage) {
            finalMessage.classList.add("show");
            finalMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

        launchConfetti(100);
        launchFireworks();

        for (let i = 0; i < 20; i++) {
            setTimeout(createHeart, i * 120);
        }
    }

    if (giftBtn) {
        giftBtn.addEventListener("click", openGift);
    }

    if (giftBox) {
        giftBox.addEventListener("click", openGift);
        giftBox.setAttribute("role", "button");
        giftBox.setAttribute("tabindex", "0");

        giftBox.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openGift();
            }
        });
    }


    /* =====================================
       7. CINEMATIC PHOTO POPUP
    ===================================== */

    const lightbox = document.createElement("div");
    lightbox.className = "photo-lightbox";

    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close photo">×</button>
        <div class="lightbox-content">
            <img src="" alt="Memory photo">
            <p class="lightbox-caption"></p>
        </div>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const lightboxCaption = lightbox.querySelector(".lightbox-caption");
    const closeButton = lightbox.querySelector(".lightbox-close");

    document.querySelectorAll(".polaroid img, .gallery img").forEach((photo) => {

        photo.style.cursor = "zoom-in";

        photo.addEventListener("click", () => {
            lightboxImage.src = photo.src;
            lightboxImage.alt = photo.alt || "Birthday memory";

            const caption = photo
                .closest(".polaroid")
                ?.querySelector("p");

            lightboxCaption.textContent =
                caption ? caption.textContent : "A beautiful memory ❤️";

            lightbox.classList.add("active");
            document.body.classList.add("lightbox-open");
        });
    });

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.classList.remove("lightbox-open");
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });

});
