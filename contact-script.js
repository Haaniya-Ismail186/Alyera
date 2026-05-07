const contactForm = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const btn = document.querySelector('.btn-send');
    btn.innerText = 'SENDING...';

    const data = new FormData(e.target);

    try {
        const response = await fetch(e.target.action, {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            btn.innerText = 'SEND MESSAGE';
            status.style.display = "block";
            status.style.color = "#8B7355";
            status.innerText = "Thank you! Your message has been sent to the owner.";
            contactForm.reset();
        } else {
            throw new Error('Error sending mail');
        }
    } catch (error) {
        btn.innerText = 'SEND MESSAGE';
        status.style.display = "block";
        status.style.color = "red";
        status.innerText = "Oops! There was a problem submitting your form.";
    }
});