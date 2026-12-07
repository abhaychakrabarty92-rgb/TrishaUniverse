
document.addEventListener("DOMContentLoaded", () => {

    const home = document.getElementById("home");
    const universe = document.getElementById("herUniverse");
    const letter = document.getElementById("letterSection");
    const final = document.getElementById("finalSection");

    const sections = [home, universe, letter, final];

    // Show only the first screen
    sections.forEach((section, index) => {
        section.style.display = index === 0 ? "flex" : "none";
    });

    function showSection(target) {
        sections.forEach(section => {
            section.style.display = "none";
        });

        target.style.display = "flex";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        createSparkles();
    }

    // Navigation buttons
    document.getElementById("enterButton")
        .addEventListener("click", () => {
            showSection(universe);
        });

    document.getElementById("letterButton")
        .addEventListener("click", () => {
            showSection(letter);
        });

    document.getElementById("finalButton")
        .addEventListener("click", () => {
            showSection(final);
            createHearts();
        });

    // Sparkle effect
    function createSparkles() {
        const container = document.getElementById("sparkles");

        for (let i = 0; i < 30; i++) {
            const sparkle = document.createElement("span");

            sparkle.textContent = "✦";
            sparkle.style.position = "fixed";
            sparkle.style.left = Math.random() * 100 + "vw";
            sparkle.style.top = Math.random() * 100 + "vh";
            sparkle.style.color = "#fbd5ff";
            sparkle.style.fontSize = (10 + Math.random() * 18) + "px";
            sparkle.style.pointerEvents = "none";
            sparkle.style.zIndex = "10";
            sparkle.style.textShadow = "0 0 15px #e5aaff";

            container.appendChild(sparkle);

            sparkle.animate([
                { opacity: 0, transform: "scale(0) rotate(0deg)" },
                { opacity: 1, transform: "scale(1.5) rotate(180deg)" },
                { opacity: 0, transform: "scale(0) rotate(360deg)" }
            ], {
                duration: 1800 + Math.random() * 1200
            });

            setTimeout(() => sparkle.remove(), 3200);
        }
    }

    // Floating hearts
    function createHearts() {
        const symbols = ["♡", "♥", "✦", "✨"];

        for (let i = 0; i < 35; i++) {
            const heart = document.createElement("span");

            heart.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            heart.style.position = "fixed";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.bottom = "-30px";
            heart.style.color = "#ffb5e8";
            heart.style.fontSize = (15 + Math.random() * 20) + "px";
            heart.style.pointerEvents = "none";
            heart.style.zIndex = "10";
            heart.style.textShadow = "0 0 15px #ff8ddd";

            document.body.appendChild(heart);

            const animation = heart.animate([
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                { transform: "translateY(-110vh) rotate(360deg)", opacity: 0 }
            ], {
                duration: 4000 + Math.random() * 3000,
                easing: "ease-out"
            });

            animation.onfinish = () => heart.remove();
        }
    }

    // Shooting stars
    function createShootingStar() {
        const star = document.createElement("div");

        star.style.position = "fixed";
        star.style.width = "100px";
        star.style.height = "2px";
        star.style.top = Math.random() * 65 + "vh";
        star.style.left = "100vw";
        star.style.background =
            "linear-gradient(90deg, transparent, white)";
        star.style.transform = "rotate(-25deg)";
        star.style.boxShadow = "0 0 12px #dcb5ff";
        star.style.pointerEvents = "none";
        star.style.zIndex = "5";

        document.body.appendChild(star);

        const animation = star.animate([
            { transform: "translate(0, 0) rotate(-25deg)", opacity: 1 },
            { transform: "translate(-120vw, 50vh) rotate(-25deg)", opacity: 0 }
        ], {
            duration: 1600,
            easing: "ease-in"
        });

        animation.onfinish = () => star.remove();
    }

    setInterval(createShootingStar, 3500);

    console.log("A Universe For My Baby ❤️");
    console.log("Made for my love ♡");

});
0

