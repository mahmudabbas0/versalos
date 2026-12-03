(function () {
  var form = document.getElementById("signup-form");
  var nameInput = document.getElementById("name");
  var emailInput = document.getElementById("email");
  var nameError = document.getElementById("name-error");
  var emailError = document.getElementById("email-error");
  var success = document.getElementById("success");
  var done = false;

  function showError(el, input, message) {
    el.textContent = message;
    el.hidden = false;
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", el.id);
  }

  function clearError(el, input) {
    el.textContent = "";
    el.hidden = true;
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (done) return;

    var personName = nameInput.value.trim();
    var email = emailInput.value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (personName === "") showError(nameError, nameInput, "Enter your name.");
    else clearError(nameError, nameInput);

    if (!emailOk) showError(emailError, emailInput, "Enter a valid email.");
    else clearError(emailError, emailInput);

    if (personName === "" || !emailOk) {
      (personName === "" ? nameInput : emailInput).focus();
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({event: "generate_lead", plan: "starter"});
    done = true;
    success.textContent = "You're signed up for Starter. We'll send the Shopify connect link to " + email + ".";
    success.hidden = false;
    form.querySelector("button").disabled = true;
  });
})();
