const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

const forgiveBtn = document.getElementById("forgiveBtn");
const angryBtn = document.getElementById("angryBtn");

const finalMessage = document.getElementById("finalMessage");


// =============================
// دخول الموقع
// =============================

startBtn.addEventListener("click", () => {

    intro.style.transition = "1s ease";
    intro.style.opacity = "0";
    intro.style.transform = "scale(1.1)";

    setTimeout(() => {

        intro.classList.add("hidden");

        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 900);

});


// =============================
// زر سامحتك
// =============================

forgiveBtn.addEventListener("click", () => {

    finalMessage.classList.remove("hidden");

    finalMessage.scrollIntoView({
        behavior: "smooth"
    });

    createHearts();

});


// =============================
// زر لسه زعلانة
// =============================

let angryClicks = 0;

angryBtn.addEventListener("click", () => {

    angryClicks++;

    const messages = [
        "طب ثانية بس 😭",
        "والله ما كان قصدي 🥺",
        "طب نعيد التفكير؟ ❤️",
        "إيمان بقى 😭❤️",
        "خلاص هفضل أحاول أصالحك 😂"
    ];

    angryBtn.textContent =
        messages[Math.min(angryClicks - 1, messages.length - 1)];

    if (angryClicks >= 4) {

        angryBtn.style.transform =
            `translate(${Math.random() * 100 - 50}px,
                       ${Math.random() * 50 - 25}px)`;

    }

});


// =============================
// قلوب
// =============================

function createHearts() {

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "♥";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";
        heart.style.fontSize =
            Math.random() * 20 + 12 + "px";

        heart.style.color = "#ff2877";

        heart.style.zIndex = "9999";

        heart.style.pointerEvents = "none";

        document.body.appendChild(heart);

        const duration =
            Math.random() * 2000 + 2000;

        heart.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },

                {
                    transform:
                        `translateY(-110vh)
                         rotate(${Math.random() * 360}deg)`,

                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-out"
            }
        );

        setTimeout(() => {
            heart.remove();
        }, duration);

    }

}