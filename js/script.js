// Floating hearts animation

function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";

    const emojis = ["❤️", "💕", "💗", "💖", "🌸"];

    heart.innerHTML =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 700);


// Final gift button

const giftBtn = document.getElementById("giftBtn");
const finalMessage = document.getElementById("finalMessage");

if (giftBtn && finalMessage) {

    giftBtn.addEventListener("click", () => {

        finalMessage.classList.add("show");

        giftBtn.style.display = "none";

        // Celebration hearts
        for (let i = 0; i < 35; i++) {
            setTimeout(createHeart, i * 100);
        }

    });

}
