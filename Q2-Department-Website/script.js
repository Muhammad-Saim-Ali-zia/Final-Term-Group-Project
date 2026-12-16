// 1. Mobile navigation menu
var menu = document.getElementById('menu');
var links = document.getElementById('links');

function toggleMenu() {
    if (links.classList.contains('open')) {
        closeMenu();
    } else {
        links.classList.add('open');
        menu.setAttribute('aria-expanded', 'true');
    }
}

function closeMenu() {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', toggleMenu);

var navLinks = links.querySelectorAll('a');
for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', closeMenu);
}

// 2. Select a program when its inquiry link is clicked.
function selectProgram(program) {
    document.getElementById('program').value = program;
    showError('program', '');
}

// 3. Admission form validation
var form = document.getElementById('inquiry');
var statusMessage = document.getElementById('status');

// Show an error below a field, or clear it if the message is empty.
function showError(id, message) {
    document.getElementById(id + '-error').textContent = message;
    if (message === '') {
        document.getElementById(id).setAttribute('aria-invalid', 'false');
    } else {
        document.getElementById(id).setAttribute('aria-invalid', 'true');
    }
}

function validateForm(event) {
    // Stop the browser from reloading the page.
    event.preventDefault();
    statusMessage.textContent = '';

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var mobile = document.getElementById('mobile').value.trim();
    var program = document.getElementById('program').value;
    var description = document.getElementById('description').value.trim();
    var valid = true;

    // Clear previous error messages.
    showError('name', '');
    showError('email', '');
    showError('mobile', '');
    showError('program', '');
    showError('description', '');

    if (name === '') {
        showError('name', 'Please enter your full name.');
        valid = false;
    }

    // Email format is checked by the browser's email input.
    if (email === '') {
        showError('email', 'Please enter your email address.');
        valid = false;
    } else if (!document.getElementById('email').validity.valid || email.indexOf('.') === -1 || email.lastIndexOf('.') < email.indexOf('@') + 2 || email.endsWith('.')) {
        showError('email', 'Please enter a valid email address.');
        valid = false;
    }

    // Remove spaces and hyphens before checking the mobile number.
    mobile = mobile.replace(/ /g, '').replace(/-/g, '');
    // Accept 03 followed by 9 digits, or +923 followed by 9 digits.
    var mobilePattern = /^(03[0-9]{9}|\+923[0-9]{9})$/;
    if (mobile === '') {
        showError('mobile', 'Please enter your mobile number.');
        valid = false;
    } else if (!mobilePattern.test(mobile)) {
        showError('mobile', 'Use 03XXXXXXXXX or +923XXXXXXXXX.');
        valid = false;
    }

    if (program === '') {
        showError('program', 'Please select an academic program.');
        valid = false;
    }

    if (description === '') {
        showError('description', 'Please enter your inquiry.');
        valid = false;
    }

    // Show success only if every field is valid.
    if (valid === true) {
        form.reset();
        statusMessage.textContent = 'Inquiry submitted successfully! (Demo only - no data was sent.)';
    } else {
        document.querySelector('[aria-invalid="true"]').focus();
    }
}

form.addEventListener('submit', validateForm);
