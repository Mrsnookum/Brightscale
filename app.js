const API_URL = "https://script.google.com/macros/s/AKfycbzQMNwFppGj6cFx81bVxYYp7OTMX2VeQv4Ey1LCv0o_JSFNvTjrMUkuO0d_oFTIJRQ/exec";

// 1. Order via WhatsApp
function order(packageType) {
    const phoneNumber = "254712153539"; // Synced with your actual number
    const message = encodeURIComponent(`Hello! I want to start a project with the ${packageType} package.`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// 2. Form Submission to Sheets
document.getElementById('contact-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const btn = this.querySelector('button');
    btn.innerText = "Sending...";
    btn.disabled = true;

    const payload = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    try {
        await fetch(API_URL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(payload)
        });
        alert("Success! We've received your request.");
        this.reset();
    } catch (f) {
        alert("Submission failed. Please use WhatsApp!");
    } finally {
        btn.innerText = "Send Message";
        btn.disabled = false;
    }
});

// 3. FAQ Accordion Logic
document.addEventListener('DOMContentLoaded', () => {
    const faqToggles = document.querySelectorAll('.faq-toggle');
    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const content = toggle.querySelector('.faq-content');
            const icon = toggle.querySelector('i');
            
            content.classList.toggle('hidden');
            icon.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
            icon.style.transition = 'transform 0.3s ease';
        });
    });
});