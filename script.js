document.addEventListener("DOMContentLoaded", () => {
  // ✅ Formulaire de contact
  const form = document.getElementById("contactForm");
  const confirmation = document.getElementById("confirmation");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      confirmation.classList.remove("hidden");
      form.reset();
    });
  }

  // ✅ Cartes projets
  const cards = document.querySelectorAll(".project-card");
  if (cards.length > 0) {
    cards.forEach(card => {
      card.addEventListener("mouseover", () => {
        card.style.transform = "scale(1.05)";
        card.style.transition = "transform 0.3s ease";
      });
      card.addEventListener("mouseout", () => {
        card.style.transform = "scale(1)";
      });
    });
  }
});
