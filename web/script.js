const form = document.getElementById("contactForm");
form.addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const result = document.getElementById("result");

  if (!name || !email.includes("@") || !email.includes(".") || message.length < 10) {
    result.textContent = "Please enter a name, valid email, and message of at least 10 characters.";
    result.style.color = "red";
  } else {
    result.textContent = "Thank you, " + name + "! Your message is valid.";
    result.style.color = "green";
    form.reset();
  }
});

document.querySelector("header h1").addEventListener("click", function() {
  this.textContent = this.textContent === "TechNova" ? "Welcome!" : "TechNova";
});
