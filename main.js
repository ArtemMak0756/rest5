const scrollBox = document.querySelector('.offers__scroll');
const btnLeft = document.querySelector('.offers__nav--left');
const btnRight = document.querySelector('.offers__nav--right');

function smoothScroll(container, distance, duration) {
    let start = container.scrollLeft;
    let currentTime = 0;
    const increment = 16;

    const animateScroll = function() {
        currentTime += increment;
        const ease = easeOutCubic(currentTime, start, distance, duration);
        container.scrollLeft = ease;

        if (currentTime < duration) {
            requestAnimationFrame(animateScroll);
        }
    };

    function easeOutCubic(t, b, c, d) {
        t /= d;
        t--;
        return c * (t * t * t + 1) + b;
    }

    animateScroll();
}

btnRight.addEventListener("click", () => {
    smoothScroll(scrollBox, 900, 600);
});

btnLeft.addEventListener("click", () => {
    smoothScroll(scrollBox, -900, 600);
});

// -----------------------------------
document.querySelectorAll('.faq-card').forEach(card => {
    card.addEventListener('click', () => {

        document.querySelectorAll('.faq-card').forEach(c => {
            if (c !== card) c.classList.remove('active');
        });

        card.classList.toggle('active');
    });
});


// -------------------------
const burger = document.getElementById("burgerBtn");
const mobileNav = document.getElementById("mobileNav");
const overlay = document.getElementById("mobileOverlay");
const closeBtn = document.getElementById("mobileClose");

closeBtn.addEventListener("click", toggleMenu);

function toggleMenu() {
    burger.classList.toggle("active");
    mobileNav.classList.toggle("active");
    overlay.classList.toggle("active");
}

burger.addEventListener("click", toggleMenu);
overlay.addEventListener("click", toggleMenu);

document.querySelectorAll(".mobile-nav__link").forEach(link => {
    link.addEventListener("click", toggleMenu);
});

// ------------------------
if (!localStorage.getItem("cookieConsent")) {
    setTimeout(() => {
        document.getElementById("cookieBanner").classList.add("show");
    }, 600);
}

document.getElementById("cookieAccept").addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "accepted");
    document.getElementById("cookieBanner").classList.remove("show");
});

document.getElementById("cookieDecline").addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "declined");
    document.getElementById("cookieBanner").classList.remove("show");
});

// ------------------------
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contact__form");
    const popup = document.getElementById("formPopup");
    const popupClose = document.getElementById("formPopupClose");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");
        let isValid = true;

        inputs.forEach(el => {
            if (el.value.trim() === "") {
                el.style.borderColor = "#d4b08a";
                isValid = false;
            } else {
                el.style.borderColor = "rgba(172, 140, 110, 0.35)";
            }
        });

        if (!isValid) return;

        popup.classList.add("show");

        form.reset();
    });

    popupClose.addEventListener("click", () => {
        popup.classList.remove("show");
    });

    popup.addEventListener("click", (e) => {
        if (e.target === popup) popup.classList.remove("show");
    });
});
