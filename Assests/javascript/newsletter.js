document.addEventListener("DOMContentLoaded", function () {

  let step = 1;

  const email = document.getElementById("newsletterEmail");
  const password = document.getElementById("newsletterPassword");
  const btn = document.getElementById("newsletterBtn");
  const toggle = document.getElementById("togglePassword");

  if (!email || !password || !btn || !toggle) return;

  btn.addEventListener("click", function () {

    if (step === 1) {
      if (!email.value.trim()) {
        alert("Please enter your email");
        return;
      }

      password.style.display = "block";
      toggle.style.display = "block"; // 👁 show
      btn.innerText = "Create Account";
      step = 2;
    } 
    else {
      if (!password.value.trim()) {
        alert("Please enter password");
        return;
      }

      alert("You are successfully signed in ✅");

      // reset
      email.value = "";
      password.value = "";
      password.style.display = "none";
      password.type = "password";
      toggle.style.display = "none"; // 👁 hide

      btn.innerText = "Sign Up";
      step = 1;
    }
  });

  // 👁 toggle
  toggle.addEventListener("click", function () {
    password.type =
      password.type === "password" ? "text" : "password";
  });

});
