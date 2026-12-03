
/* CUSTOMIZE HERE */

const SECRET_PASSWORD = "love";

// Password screen
function unlockWebsite() {
    const entered = document.getElementById("password").value;

    if (entered === SECRET_PASSWORD) {
        document.getElementById("lockScreen").classList.remove("active");
        document.getElementById("giftScreen").classList.add("active");
    } else {
        document.getElementById("error").textContent =
            "Oops! That's not the password 💗";
    }
}

// Allow Enter key
document.getElementById("password").addEventListener("keydown", function(e) {
    if (e.key === "Enter") unlockWebsite();
});

// Gift opening
function openGift() {
    document.getElementById("giftScreen").classList.remove("active");

    document.getElementById("mainWebsite").classList.remove("hidden");

    document.getElementById("home").scrollIntoView();

    celebrate();
}

// Love letter
function openLetter() {
    document.getElementById("letterMessage").classList.remove("hidden");
}

function closeLetter() {
    document.getElementById("letterMessage").classList.add("hidden");
}

// Birthday cake
let candlesBlown = false;

function blowCandles() {
    const candles = document.querySelectorAll(".candle");

    if (candlesBlown) {
        document.getElementById("wishMessage").textContent =
            "Make another wish! 💖";

        candles.forEach(c => c.classList.remove("off"));
        candlesBlown = false;
        return;
    }

    candles.forEach(c => c.classList.add("off"));

    document.getElementById("wishMessage").textContent =
        "✨ Your wish is on its way! Happy Birthday! ❤️";

    candlesBlown = true;

    confetti();
}

// Final surprise
function celebrate() {
    confetti();

    document.getElementById("finalMessage").textContent =
        "You are truly special. Sending you lots of love! 💖";

    for (let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 100);
    }
}

// Confetti animation
function confetti() {
    const emojis = ["💖", "💕", "✨", "🌸", "🎉", "💗"];

    for (let i = 0; i < 80; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti";
        piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.fontSize = (12 + Math.random() * 20) + "px";
        piece.style.animationDuration = (2 + Math.random() * 3) + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 5000);
    }
}

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = ["♡", "♥", "💗", "💕"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 900);

// Music
let musicPlaying = false;

function toggleMusic() {
    const music = document.getElementById("music");

    if (!musicPlaying) {
        music.play()
            .then(() => {
                musicPlaying = true;
            })
            .catch(() => {
                alert("Add a music.mp3 file to your website folder first!");
            });
    } else {
        music.pause();
        musicPlaying = false;
    }
}
