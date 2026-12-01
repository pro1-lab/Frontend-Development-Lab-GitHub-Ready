const form = document.querySelector("#regForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value;
  const course = document.querySelector("#course").value;
  const gender = document.querySelector('input[name="gender"]:checked');
  const terms = document.querySelector("#terms").checked;

  document.querySelectorAll(".error").forEach((item) => item.textContent = "");
  document.querySelector("#successMsg").textContent = "";

  let valid = true;
  const showError = (id, message) => {
    document.querySelector(`#${id}`).textContent = message;
    valid = false;
  };

  if (!name) showError("nameError", "Name is required.");
  else if (!/^[A-Za-z ]+$/.test(name)) showError("nameError", "Name should contain only letters and spaces.");
  else if (name.length < 2) showError("nameError", "Name must contain at least 2 characters.");

  if (!email) showError("emailError", "Email is required.");
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) showError("emailError", "Enter a valid email address.");

  if (password.length < 6) showError("passwordError", "Password must be at least 6 characters.");
  if (!gender) showError("genderError", "Please select a gender.");
  if (!course) showError("courseError", "Please select a course.");
  if (!terms) showError("termsError", "Accept Terms & Conditions.");

  if (valid) {
    document.querySelector("#successMsg").textContent = "Registration Successful!";
    form.reset();
  }
});
