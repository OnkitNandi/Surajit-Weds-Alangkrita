document.addEventListener("DOMContentLoaded", () => {
    const envelopeScreen = document.getElementById("envelope-screen");
    const openEnvelopeBtn = document.getElementById("open-envelope-btn");
    const envelopeCard = document.getElementById("envelope-card");
    const mainCard = document.getElementById("main-card");

    // 1. Create Subtle Floating Golden Particles on Envelope Screen
    const particlesContainer = document.getElementById("particles-container");
    if (particlesContainer) {
        for (let i = 0; i < 18; i++) {
            const particle = document.createElement("span");
            particle.classList.add("particle");
            const size = Math.random() * 6 + 3;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${Math.random() * 7 + 6}s`;
            particle.style.animationDelay = `${Math.random() * 5}s`;
            particlesContainer.appendChild(particle);
        }
    }

    // 2. Open Envelope Interaction
    function openInvitation() {
        envelopeCard.classList.add("opening");
        
        setTimeout(() => {
            envelopeScreen.classList.add("fade-out");
            mainCard.classList.remove("hidden");
            window.scrollTo(0, 0);
            triggerScrollReveal();
        }, 450);
    }

    openEnvelopeBtn.addEventListener("click", openInvitation);
    openEnvelopeBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openInvitation();
        }
    });

    // 3. Live Wedding Countdown Timer (19 February 2027)
    const weddingDate = new Date("2027-02-19T19:00:00+05:30").getTime();

    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minutesEl = document.getElementById("cd-minutes");
    const secondsEl = document.getElementById("cd-seconds");

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance <= 0) {
            daysEl.textContent = "00";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, "0");
        hoursEl.textContent = String(hours).padStart(2, "0");
        minutesEl.textContent = String(minutes).padStart(2, "0");
        secondsEl.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // 4. Scroll Reveal Animation
    function triggerScrollReveal() {
        const reveals = document.querySelectorAll(".reveal");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                    }
                });
            },
            { threshold: 0.14 }
        );

        reveals.forEach((el) => observer.observe(el));
    }
});