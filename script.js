// 1. COMPTE À REBOURS JUSQU'AU 22 DÉCEMBRE 2026 À 20H00
const eventDate = new Date("December 22, 2026 20:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML = "<strong>🔥 C'EST CE SOIR À EDEN BEACH !</strong>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = String(days).padStart(2, "0");
  document.getElementById("hours").innerText = String(hours).padStart(2, "0");
  document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
  document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// 2. ENVOI DU FORMULAIRE VERS WHATSAPP
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const tel = document.getElementById("tel").value.trim();
  const personnes = document.getElementById("personnes").value;
  const numeroWhatsApp = document.getElementById("numeroDestination").value;
  const msg = document.getElementById("message").value.trim();

  const texte =
    `Bonjour REAL'EKIP ! Je souhaite réserver pour la soirée NO LIMITE (22 Déc. à Eden Beach) :\n` +
    `• Nom : ${nom}\n` +
    `• Contact : ${tel}\n` +
    `• Formule : ${personnes}\n` +
    `• Note : ${msg || "Aucune"}`;

  const url = `https://wa.me{numeroWhatsApp}?text=${encodeURIComponent(texte)}`;
  window.open(url, "_blank");
});
