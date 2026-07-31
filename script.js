// Tap button -> Page 2
function nextPage() {
    document.body.style.opacity = "0";

    setTimeout(() => {
        window.location.href = "page2.html";
    }, 700);
}

// Smooth page fade in
window.onload = function () {
    document.body.style.opacity = "1";
};

// Floating Hearts
const heartsContainer = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (20 + Math.random() * 35) + "px";

    heart.style.animationDuration = (4 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

// Create hearts continuously
setInterval(createHeart, 250);

// Fade transition
document.body.style.opacity = "0";
document.body.style.transition = "opacity 0.8s";