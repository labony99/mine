
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        menuToggle.innerHTML =
            navLinks.classList.contains("active") ? "✕" : "☰";

    });

    // Close menu after clicking a link

    const navItems = document.querySelectorAll(".nav-links a");

    navItems.forEach(function (item) {

        item.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.innerHTML = "☰";

        });

    });

}


// ==============================
// AUTOMATIC COPYRIGHT YEAR
// ==============================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ==============================
// EMAILJS INITIALIZATION
// ==============================

emailjs.init({
    publicKey: "j7tF-CP8rXvGfQTWf"
});


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const formNote = document.getElementById("formNote");
        const sendBtn = document.getElementById("sendBtn");

        formNote.textContent = "Sending message...";

        sendBtn.disabled = true;
        sendBtn.textContent = "Sending...";

        emailjs.sendForm(
            "service_rhc2ygk",
            "template_e9n7bij",
            contactForm
        )

        .then(function (response) {

            console.log("SUCCESS!", response.status, response.text);

            formNote.textContent = "Message sent successfully! Thank you.";
            
            contactForm.reset();

        })

        .catch(function (error) {

            console.error("EMAILJS ERROR:", error);

            formNote.textContent =
                "Message failed! Please try again.";

        })

        .finally(function () {

            sendBtn.disabled = false;
            sendBtn.textContent = "Send Message →";

        });

    });

}
