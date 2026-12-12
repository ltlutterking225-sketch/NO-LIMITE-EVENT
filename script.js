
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

      const url = "whatsapp://send?phone=" + numeroWhatsApp + "&text=" + encodeURIComponent(texte);
  window.location.href = url;
});

const venueVideo = document.getElementById("venueVideo");
const artistAudio = document.getElementById("artistAudio");
const soundToggleBtn = document.getElementById("soundToggleBtn");
let isArtistSoundEnabled = true;

if (venueVideo && artistAudio) {
  venueVideo.addEventListener("play", () => {
    venueVideo.muted = true;
    if (isArtistSoundEnabled) {
      artistAudio.play().catch(() => {});
    }
  });

  venueVideo.addEventListener("pause", () => {
    artistAudio.pause();
  });

  venueVideo.addEventListener("ended", () => {
    artistAudio.pause();
    artistAudio.currentTime = 36;
  });

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      isArtistSoundEnabled = !isArtistSoundEnabled;
      if (isArtistSoundEnabled) {
        soundToggleBtn.textContent = "🔊 Son Artiste : Actif";
        if (!venueVideo.paused) artistAudio.play().catch(() => {});
      } else {
        soundToggleBtn.textContent = "🔇 Son Artiste : Coupé";
        artistAudio.pause();
      }
    });
  }
}
