// Toggle password visibility with eye icon
function togglePassword() {
  const password = document.getElementById("password");
  const toggle = document.getElementById("togglePassword");

  if (password.type === "password") {
    password.type = "text";
    toggle.classList.remove("fa-eye");
    toggle.classList.add("fa-eye-slash");
  } else {
    password.type = "password";
    toggle.classList.remove("fa-eye-slash");
    toggle.classList.add("fa-eye");
  }
}

// Form validation
function validateForm() {
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  let isValid = true;

  // Email validation
  if (email.value.trim() === "") {
    showError(email, "Email cannot be blank");
    isValid = false;
  } else if (!isValidEmail(email.value.trim())) {
    showError(email, "Email is not valid");
    isValid = false;
  } else {
    showSuccess(email);
  }

  // Password validation
  if (password.value.trim() === "") {
    showError(password, "Password cannot be blank");
    isValid = false;
  } else if (password.value.length < 6) {
    showError(password, "Password must be at least 6 characters");
    isValid = false;
  } else {
    showSuccess(password);
  }

  return isValid; // prevents form submission if false
}

function showError(input, message) {
  const formControl = input.parentElement.parentElement;
  const small = formControl.querySelector("small");
  small.textContent = message;
  small.style.visibility = "visible";
  input.style.borderColor = "red";
}

function showSuccess(input) {
  const formControl = input.parentElement.parentElement;
  const small = formControl.querySelector("small");
  small.style.visibility = "hidden";
  input.style.borderColor = "green";
}

function isValidEmail(email) {
  const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@(([^<>()\[\]\\.,;:\s@"]+\.)+[^<>()\[\]\\.,;:\s@"]{2,})$/i;
  return re.test(email);
}