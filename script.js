// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links li");

hamburger.addEventListener("click", () => {
    // Toggle Nav
    navLinks.classList.toggle("active");
    
    // Burger Animation
    hamburger.classList.toggle("active");
});

// Close menu when a link is clicked
links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
    });
});

// Navbar background change on scroll
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,0.1)";
        navbar.style.padding = "5px 20px";
    } else {
        navbar.style.boxShadow = "none";
        navbar.style.padding = "15px 20px";
    }
});

// Intersection Observer for Scroll Animations
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add("visible");
            appearOnScroll.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// WhatsApp Button: Build wa.me link dynamically from the message textarea
const WHATSAPP_NUMBER = "905320000000"; // <-- numaranızı buraya girin (başında 0 olmadan, ülke kodu ile)

const messageInput = document.getElementById("message");
const whatsappBtn = document.getElementById("whatsappBtn");
const phoneInput = document.getElementById("phone");

function updateWhatsAppLink() {
    const message = messageInput ? messageInput.value.trim() : "";
    const phone = phoneInput ? phoneInput.value.trim() : "";
    
    let fullMessage = message;
    if (phone) {
        fullMessage = `Tel: ${phone}\n\n${message}`;
    }
    
    const encodedMessage = encodeURIComponent(fullMessage || "Merhaba, Gökçe Harita hakkında bilgi almak istiyorum.");
    if (whatsappBtn) {
        whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    }
}

// Keep the link updated as user types
if (messageInput) messageInput.addEventListener("input", updateWhatsAppLink);
if (phoneInput) phoneInput.addEventListener("input", updateWhatsAppLink);

// Initialize with default message
updateWhatsAppLink();

// Prevent default form submission, let the <a> tag handle navigation
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
    });
}
