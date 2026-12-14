const form = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");
const resultCard = document.getElementById("resultCard");
const resultList = document.getElementById("resultList");

function showError(id, message) {
  document.getElementById(id + "Error").textContent = message;
}

function clearErrors() {
  ["fullName", "email", "phone", "terms"].forEach(id => showError(id, ""));
  formMessage.textContent = "";
  formMessage.className = "form-message";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  clearErrors();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const termsAccepted = document.getElementById("terms").checked;

  let valid = true;

  if (fullName.length < 2) {
    showError("fullName", "Please enter your name (at least 2 characters).");
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError("email", "Please enter a valid email address.");
    valid = false;
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length !== 10) {
    showError("phone", "Please enter a 10-digit phone number.");
    valid = false;
  }

  if (!termsAccepted) {
    showError("terms", "Please confirm before submitting.");
    valid = false;
  }

  if (!valid) {
    formMessage.textContent = "Please correct the highlighted fields.";
    return;
  }

  const labels = {
    fullName: "Full name",
    email: "Email",
    phone: "Phone",
    dob: "Date of birth",
    gender: "Gender",
    city: "City",
    message: "About you"
  };

  resultList.innerHTML = "";
  Object.entries(labels).forEach(([id, label]) => {
    const value = document.getElementById(id).value.trim() || "Not provided";
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    resultList.append(dt, dd);
  });

  formMessage.textContent = "Form submitted successfully (demo only).";
  formMessage.classList.add("success");
  resultCard.hidden = false;
  resultCard.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("resetButton").addEventListener("click", () => {
  form.reset();
  clearErrors();
  resultCard.hidden = true;
  document.getElementById("fullName").focus();
});
