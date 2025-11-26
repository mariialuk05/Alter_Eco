document.addEventListener("DOMContentLoaded", function () {
    // Modal Elements
    const modal = document.querySelector("#reset-modal");
    const closeModal = document.querySelector(".close-btn");
    const forgotPasswordLink = document.querySelector("#forgot-password");
    const forgotUsernameLink = document.querySelector("#forgot-username");
    const resetForm = document.querySelector("#reset-form");

    // Open modal for forgot password or forgot username
    function openResetModal(resetType) {
        // Set default value in dropdown
        document.querySelector("#reset-type").value = resetType;
        modal.style.display = "block"; // Show modal
    }

    // When user clicks "Forgot your password?"
    forgotPasswordLink.addEventListener("click", function (event) {
        event.preventDefault(); // Prevent default link behavior
        openResetModal("password"); // Open with password reset pre-selected
    });

    // When user clicks "Forgot your username?"
    forgotUsernameLink.addEventListener("click", function (event) {
        event.preventDefault(); // Prevent default link behavior
        openResetModal("username"); // Open with username reset pre-selected
    });

    // Close modal when user clicks the close button (X)
    closeModal.addEventListener("click", function () {
        modal.style.display = "none"; // Hide modal
    });

    // Handle form submission in the modal (simulate reset link)
    resetForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.querySelector("#reset-email").value;
        const resetType = document.querySelector("#reset-type").value;

        if (!email || !resetType) {
            alert("Please fill in all fields.");
            return;
        }

        // Simulate sending a reset link
        alert(`A reset link for your ${resetType} has been sent to ${email}.`);
        modal.style.display = "none"; // Close modal after form submission
    });

    // Register form validation
    const registerForm = document.querySelector("#register-form");
    registerForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const firstName = document.getElementById("first-name").value;
        const lastName = document.getElementById("last-name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const address = document.getElementById("address").value;

        if (!firstName || !lastName || !email || !phone || !address) {
            alert("Please fill in all fields.");
            return;
        }

        alert("Registration Successful!");
    });

    // Login form validation
    const loginButton = document.getElementById("login-submit");
    loginButton.addEventListener('click', function (event) {
        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        if (!username || !password) {
            alert("Please enter both username and password.");
            return;
        }

        alert("Login Successful!");
    });
});

// Function to show the side pop-up
window.onload = function() {
    setTimeout(function() {
        document.getElementById('side-popup').classList.add('show');
    }, 2000); // Delay popup show after 2 seconds

    // Close the popup when clicked on the close button
    document.getElementById('close-btn').addEventListener('click', function() {
        document.getElementById('side-popup').classList.remove('show');
    });

    // Close the popup when the Shop Now link is clicked
    document.querySelector('.popup-link').addEventListener('click', function() {
        document.getElementById('side-popup').classList.remove('show');
    });
};