// Inisialisasi Ikon Lucide
lucide.createIcons();

// Ambil nama tamu dari parameter URL (?to=Nama+Tamu)
const params = new URLSearchParams(window.location.search);
const guestParam = params.get("to");
if (guestParam) {
  document.getElementById("guest-name-cover").textContent = guestParam;
  document.getElementById("nama").value = guestParam;
}

// Variabel Audio
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
let isPlaying = false;

// Buka Cover Undangan & Putar Musik Otomatis
function openInvitation() {
  document.getElementById("opening-cover").classList.add("opened");
  document.body.classList.remove("overflow-hidden");
  document.body.classList.add("overflow-x-hidden");

  // Tampilkan tombol kontrol musik
  musicToggle.classList.remove("hidden");

  // Putar musik otomatis
  bgMusic.volume = 0.7;
  bgMusic
    .play()
    .then(() => {
      isPlaying = true;
      setMusicIcon(true);
    })
    .catch(() => {
      isPlaying = false;
      setMusicIcon(false);
      showToast("Ketuk tombol musik di kanan bawah untuk memutar lagu.");
    });
}

// Ubah Ikon Musik (Play / Pause)
function setMusicIcon(playing) {
  musicToggle.innerHTML = playing
    ? '<i data-lucide="disc-3" class="h-6 w-6 animate-spin-slow"></i>'
    : '<i data-lucide="volume-x" class="h-6 w-6"></i>';
  lucide.createIcons();
}

// Tombol Play / Pause Musik
function toggleMusic() {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    setMusicIcon(false);
  } else {
    bgMusic
      .play()
      .then(() => {
        isPlaying = true;
        setMusicIcon(true);
      })
      .catch(() => {
        showToast(
          "Pastikan file MP3 berada di folder yang sama dengan index.html",
        );
      });
  }
}

// Otomatis pause saat pindah tab/aplikasi lain
document.addEventListener("visibilitychange", () => {
  if (document.hidden && isPlaying) {
    bgMusic.pause();
  } else if (!document.hidden && isPlaying) {
    bgMusic.play().catch(() => {});
  }
});

// Countdown Timer ke 09 Januari 2027 08:00 WIT
const targetDate = new Date("2027-01-09T08:00:00+09:00").getTime();
function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").classList.add("hidden");
    document.getElementById("countdown-message").classList.remove("hidden");
    return;
  }

  const d = Math.floor(distance / (1000 * 60 * 60 * 24));
  const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(d).padStart(2, "0");
  document.getElementById("hours").textContent = String(h).padStart(2, "0");
  document.getElementById("minutes").textContent = String(m).padStart(2, "0");
  document.getElementById("seconds").textContent = String(s).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Scroll Reveal Animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Active Navbar Highlight saat Scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((section) => {
    const top = section.offsetTop - 160;
    if (window.scrollY >= top) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Toast Helper
function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-msg").textContent = msg;
  toast.classList.remove("translate-y-24", "opacity-0");
  setTimeout(() => {
    toast.classList.add("translate-y-24", "opacity-0");
  }, 2800);
}

// Salin Rekening
function copyText(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`${label} berhasil disalin!`);
  });
}

// Lightbox Galeri
function openLightbox(src) {
  document.getElementById("lightbox-img").src = src;
  const lb = document.getElementById("lightbox");
  lb.classList.remove("hidden");
  lb.classList.add("flex");
}
function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.classList.add("hidden");
  lb.classList.remove("flex");
}

// RSVP & Ucapan (tersimpan di localStorage)
const STORAGE_KEY = "aqiqah_wishes_v2";

function getWishes() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function renderWishes() {
  const list = document.getElementById("wishes-list");
  const wishes = getWishes();

  if (wishes.length === 0) {
    list.innerHTML = `
            <p class="text-center text-sm text-charcoal/55 italic py-6">
              Belum ada ucapan &amp; doa. Jadilah yang pertama mengirimkan doa!
            </p>
          `;
    return;
  }

  list.innerHTML = wishes
    .map(
      (w) => `
        <div class="rounded-2xl border border-gold/25 bg-white p-4 shadow-sm space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <p class="font-semibold text-sm text-sageDark">${escapeHtml(w.nama)}</p>
            <span class="rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
              w.status === "Hadir"
                ? "bg-sage/15 text-sageDark"
                : "bg-gold/15 text-charcoal/70"
            }">
              ${escapeHtml(w.status)} ${w.status === "Hadir" ? `(${escapeHtml(w.jumlah)})` : ""}
            </span>
          </div>
          <p class="text-sm text-charcoal/80 leading-relaxed">${escapeHtml(w.ucapan)}</p>
          <p class="text-[11px] text-charcoal/45">${escapeHtml(w.waktu)}</p>
        </div>
      `,
    )
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.getElementById("rsvp-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const status = document.getElementById("status").value;
  const jumlah = document.getElementById("jumlah").value;
  const ucapan = document.getElementById("ucapan").value.trim();
  if (!nama || !ucapan) return;

  const wishes = getWishes();
  wishes.unshift({
    nama,
    status,
    jumlah,
    ucapan,
    waktu: new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
  renderWishes();
  e.target.reset();
  showToast("Terima kasih! Ucapan & konfirmasi terkirim.");
});

renderWishes();
