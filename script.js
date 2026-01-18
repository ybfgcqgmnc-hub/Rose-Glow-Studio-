/* ===============================
   Rose & Glow — script.js (Full)
   Works with the provided index.html
   =============================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- Toast ---------- */
function toast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2300);
}

/* ---------- Smooth scroll helper ---------- */
function goTo(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ===============================
   Theme toggle (saved)
   =============================== */
const themeBtn = $("#themeToggle");
const THEME_KEY = "rg-theme";

function syncThemeIcon() {
  if (!themeBtn) return;
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "🌙" : "✨";
}

(function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark") document.body.classList.add("dark");
  syncThemeIcon();
})();

themeBtn?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
  syncThemeIcon();
});

/* ===============================
   Mobile menu
   =============================== */
const burger = $("#burger");
const mobileMenu = $("#mobileMenu");

function closeMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.remove("open");
  mobileMenu.setAttribute("aria-hidden", "true");
}
function toggleMenu() {
  if (!mobileMenu) return;
  const open = mobileMenu.classList.toggle("open");
  mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
}

burger?.addEventListener("click", toggleMenu);
$$("a", mobileMenu || document).forEach(a => {
  if (mobileMenu && mobileMenu.contains(a)) a.addEventListener("click", closeMenu);
});

/* ===============================
   Reveal on scroll
   =============================== */
const revealEls = $$(".reveal");
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("isVisible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.14 }
);
revealEls.forEach(el => revealObserver.observe(el));

/* ===============================
   Tilt effect (hero card)
   =============================== */
const tiltCard = $("#tiltCard");
if (tiltCard) {
  tiltCard.addEventListener("mousemove", (e) => {
    const r = tiltCard.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    const rx = (-py * 10).toFixed(2);
    const ry = (px * 12).toFixed(2);
    tiltCard.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "rotateX(0) rotateY(0)";
  });
}

/* ===============================
   Stats count-up
   =============================== */
function animateCount(el, to) {
  const target = parseFloat(to);
  const isFloat = String(target).includes(".");
  const duration = 900;
  const start = performance.now();

  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = target * eased;

    el.textContent = isFloat ? value.toFixed(1) : Math.round(value).toString();

    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        animateCount(el, el.dataset.count || "0");
        statObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.55 }
);

$$(".statNum").forEach(el => statObserver.observe(el));

/* ===============================
   Services filter
   =============================== */
const filterBtns = $$(".filter");
const serviceCards = $$(".service");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("isActive"));
    btn.classList.add("isActive");

    const cat = btn.dataset.filter;

    serviceCards.forEach(card => {
      const match = cat === "all" || card.dataset.cat === cat;
      card.style.opacity = match ? "1" : "0.18";
      card.style.pointerEvents = match ? "auto" : "none";
      card.style.transform = match ? "translateY(0)" : "translateY(2px)";
    });
  });
});

/* ===============================
   Reviews slider
   =============================== */
const reviews = [
  { stars: 5, text: "My hair looked polished and expensive without trying. Calm atmosphere, perfect details.", name: "Sophia M.", role: "Blowout" },
  { stars: 5, text: "Clean, soft, professional. I left feeling confident and relaxed.", name: "Emily R.", role: "Brow shaping" },
  { stars: 5, text: "Exactly the subtle glam I wanted. Nothing overdone — just beautiful.", name: "Lily A.", role: "Soft makeup" },
  { stars: 5, text: "Best gel manicure I’ve had in months. Smooth finish, neat cuticles, zero stress.", name: "Anna K.", role: "Gel manicure" },
];

let rIndex = 0;
const starsEl = $("#stars");
const textEl = $("#reviewText");
const nameEl = $("#reviewName");
const roleEl = $("#reviewRole");

function renderReview(i) {
  const r = reviews[i];
  if (starsEl) starsEl.textContent = "★★★★★".slice(0, r.stars);
  if (textEl) textEl.textContent = r.text;
  if (nameEl) nameEl.textContent = r.name;
  if (roleEl) roleEl.textContent = "• " + r.role;

  const card = $(".reviewCard");
  card?.animate(
    [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }],
    { duration: 220, easing: "ease-out" }
  );
}
renderReview(rIndex);

$("#prevReview")?.addEventListener("click", () => {
  rIndex = (rIndex - 1 + reviews.length) % reviews.length;
  renderReview(rIndex);
});
$("#nextReview")?.addEventListener("click", () => {
  rIndex = (rIndex + 1) % reviews.length;
  renderReview(rIndex);
});

// auto-rotate
setInterval(() => {
  rIndex = (rIndex + 1) % reviews.length;
  renderReview(rIndex);
}, 7500);

/* ===============================
   Booking modal
   =============================== */
const modal = $("#modal");
const closeModalBtn = $("#closeModal");
const serviceSelect = $("#serviceSelect");
const dateInput = $("#dateInput");
const bookingHint = $("#bookingHint");

function openModal(prefillService = "") {
  if (!modal) return;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // min date = today
  if (dateInput) {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // prefill service
  if (serviceSelect && prefillService) {
    const exists = Array.from(serviceSelect.options).some(
      o => (o.value === prefillService) || (o.textContent === prefillService)
    );

    if (!exists) {
      const opt = document.createElement("option");
      opt.value = prefillService;
      opt.textContent = prefillService;
      serviceSelect.appendChild(opt);
    }

    serviceSelect.value = prefillService;
  }

  if (bookingHint) bookingHint.textContent = "";
  setTimeout(() => serviceSelect?.focus(), 50);
}

;/* ===============================
   BOOKING BUTTONS (Choose)
================================ */

const bookingButtons = document.querySelectorAll(".openBooking");

bookingButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const service = btn.dataset.service || "";
    openModal(service);
  });
});