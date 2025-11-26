const form = document.getElementById('contactForm');
const responseMessage = document.getElementById('responseMessage');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    // Simulate a successful submission (replace with actual API call if needed)
    const isSuccess = true; // Simulate success or failure

    if (isSuccess) {
        responseMessage.textContent = 'Your message has been sent successfully!';
        responseMessage.className = 'message success';
    } else {
        responseMessage.textContent = 'An error occurred. Please try again.';
        responseMessage.className = 'message error';
    }

    responseMessage.style.display = 'block';
});
