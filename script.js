document.addEventListener('DOMContentLoaded', () => {
    // Getting elements
    const form = document.getElementById('registrationForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const submitBtn = document.getElementById('submitBtn');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    // Validation functions
    function validateName() {
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required.';
            return false;
        }
        nameError.textContent = '';
        return true;
    }

    function validateEmail() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            return false;
        }
        emailError.textContent = '';
        return true;
    }

    function validatePassword() {
        if (passwordInput.value.length < 6) {
            passwordError.textContent = 'Password must be at least 6 characters long.';
            return false;
        }
        passwordError.textContent = '';
        return true;
    }

    // validation function to enable/disable the submit button
    function validateForm() {
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();

        // Enable button 
        submitBtn.disabled = !(isNameValid && isEmailValid && isPasswordValid);
    }

    // Event listeners 
    nameInput.addEventListener('input', validateForm);
    emailInput.addEventListener('input', validateForm);
    passwordInput.addEventListener('input', validateForm);

    // Form submission
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        
        // Final check before submission
        if (!submitBtn.disabled) {
            alert('Form submitted successfully!');
            form.reset();
            nameError.textContent = '';
            emailError.textContent = '';
            passwordError.textContent = '';
            submitBtn.disabled = true;
        }
    });
});