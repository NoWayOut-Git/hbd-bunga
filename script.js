const surpriseBtn = document.getElementById("surpriseBtn");
const message = document.getElementById("message");
const confettiContainer = document.getElementById("confetti");

surpriseBtn.addEventListener("click", function () {

    message.classList.remove("hidden");

    surpriseBtn.textContent = "Happy Birthday, Bunga! ♡";

    surpriseBtn.disabled = true;

    // Membuat confetti
    const symbols = ["♡", "✦", "🌸", "🎀", "✨"];

    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("div");

        confetti.classList.add("confetti-piece");

        confetti.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        confetti.style.fontSize =
            (Math.random() * 15 + 12) + "px";

        confettiContainer.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }
});
