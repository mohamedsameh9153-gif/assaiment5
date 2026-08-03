var typed = new Typed(".typing", {
    strings: [
        "Freelancer",
        "Designer",
        "Developer",
        "Photographer"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1000,
    loop: true
});
const bars = document.querySelectorAll(".progress-bar");

window.addEventListener("load", () => {
    bars.forEach(bar => {
        const width = bar.style.width || getComputedStyle(bar).width;
        const percentage = bar.classList.contains("html") ? "85%" :
            bar.classList.contains("css") ? "75%" :
                bar.classList.contains("php") ? "50%" :
                    bar.classList.contains("js") ? "90%" : "0%";

        bar.style.width = "0";

        setTimeout(() => {
            bar.style.transition = "1.5s";
            bar.style.width = percentage;
        }, 300);
    });
});
let counters = document.querySelectorAll(".count");

counters.forEach(counter => {

    let target = +counter.dataset.target;
    let count = 0;
    let speed = target / 100;

    let update = () => {

        count += speed;

        if (count < target) {
            counter.innerText = Math.ceil(count);
            requestAnimationFrame(update);
        } else {
            counter.innerText = target;
        }

    }

    update();

});
const cards = document.querySelectorAll(".blog-card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});