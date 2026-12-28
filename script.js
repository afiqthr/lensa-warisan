
// Animated Heritage Counters

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            let current = 0;

            counter.textContent = "00";

            const timer = setInterval(() => {

                current++;

                counter.textContent =
                    String(current).padStart(2, "0");

                if (current >= target) {
                    clearInterval(timer);
                }

            }, 200);

            counterObserver.unobserve(counter);
        }

    });

}, {
    threshold: 0.5
});

counters.forEach((counter) => {
    counterObserver.observe(counter);
});

// Back to Top Button

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            backToTop.style.display = "block";

        } else {

            backToTop.style.display = "none";

        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// Exhibition Slideshow

let slideIndex = 0;

let slideImages = [
    "threads.jpg",
    "tradition.jpg",
    "borneo.jpg"
];

let slideTitles = [
    "Threads of Heritage",
    "Tradition Meets Today",
    "Colours of Borneo"
];

function showSlide() {

    document.getElementById("slideImage").src =
        slideImages[slideIndex];

    document.getElementById("slideImage").alt =
        slideTitles[slideIndex];

    document.getElementById("slideTitle").innerHTML =
        slideTitles[slideIndex];

}

function nextSlide() {

    slideIndex++;

    if (slideIndex >= slideImages.length) {
        slideIndex = 0;
    }

    showSlide();

}

function previousSlide() {

    slideIndex--;

    if (slideIndex < 0) {
        slideIndex = slideImages.length - 1;
    }

    showSlide();

}
