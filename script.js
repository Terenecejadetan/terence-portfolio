const imagecarrousel = document.querySelectorAll(".image-carrousel-slide");
const carrouseldots = document.querySelectorAll(".image-carrousel-dot");
const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");

let currentImage = 0;

if (nextImage && previousImage) {

    nextImage.addEventListener("click", function() {

        currentImage = (currentImage + 1) % imagecarrousel.length;

        for (let i = 0; i < imagecarrousel.length; i++) {
            imagecarrousel[i].classList.remove("active");
            carrouseldots[i].classList.remove("active");
        }

        imagecarrousel[currentImage].classList.add("active");
        carrouseldots[currentImage].classList.add("active");

    });

    previousImage.addEventListener("click", function() {

        currentImage = (currentImage - 1 + imagecarrousel.length) % imagecarrousel.length;

        for (let i = 0; i < imagecarrousel.length; i++) {
            imagecarrousel[i].classList.remove("active");
            carrouseldots[i].classList.remove("active");
        }

        imagecarrousel[currentImage].classList.add("active");
        carrouseldots[currentImage].classList.add("active");

    });

}

for (let i = 0; i < carrouseldots.length; i++) {

    carrouseldots[i].addEventListener("click", function() {

        currentImage = i;

        for (let j = 0; j < imagecarrousel.length; j++) {
            imagecarrousel[j].classList.remove("active");
            carrouseldots[j].classList.remove("active");
        }

        imagecarrousel[currentImage].classList.add("active");
        carrouseldots[currentImage].classList.add("active");

    });

}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("active");

        const isExpanded = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isExpanded);

    });

    const links = document.querySelectorAll(".nav-links a");

    for (let i = 0; i < links.length; i++) {

        links[i].addEventListener("click", function() {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    }

}

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        alert("Thank you, " + name + "! Your message has been received.");

        contactForm.reset();

    });

}