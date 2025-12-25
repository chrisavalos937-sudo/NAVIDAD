const envelope = document.getElementById("envelope");
const sound = document.getElementById("sound");

const message = {
    title: "Querido Amor ❤️",
    text1: "En esta época mágica del año, solo quiero recordarte que tú eres mi mejor regalo.",
    text2: "Espero que esta Navidad esté llena de luz, amor y momentos inolvidables juntos.",
    text3: "¡Te deseo unas felices fiestas!",
    firma: "Para ti, con todo mi amor 💖"
};

let opened = false;

envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;

    envelope.classList.add("open");

    if (sound) {
        sound.play().catch(() => {});
    }

    typeWriter("title", message.title, 50, () => {
        typeWriter("text1", message.text1, 35, () => {
            typeWriter("text2", message.text2, 35, () => {
                typeWriter("text3", message.text3, 35, () => {
                    typeWriter("firma", message.firma, 45);
                });
            });
        });
    });
});

/* EFECTO MÁQUINA DE ESCRIBIR */
function typeWriter(id, text, speed, callback) {
    const element = document.getElementById(id);
    let i = 0;
    element.textContent = "";

    const interval = setInterval(() => {
        element.textContent += text.charAt(i);
        i++;
        if (i >= text.length) {
            clearInterval(interval);
            if (callback) callback();
        }
    }, speed);
}

/* NIEVE */
function createSnowflake() {
    const flake = document.createElement("div");
    flake.classList.add("snowflake");
    flake.textContent = "❄";
    flake.style.left = Math.random() * window.innerWidth + "px";
    flake.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.body.appendChild(flake);
    setTimeout(() => flake.remove(), 5000);
}

setInterval(createSnowflake, 250);
