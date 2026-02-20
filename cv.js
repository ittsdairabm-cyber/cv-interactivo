// ==========================
// 1) Acordeón (FIX): al clicar en un summary,
// se cierra todo y se abre SOLO el que has clicado.
// ==========================
function makeAccordion(groupSelector) {
  const groups = document.querySelectorAll(groupSelector);

  groups.forEach((group) => {
    const items = [...group.querySelectorAll("details")];

    items.forEach((item) => {
      const summary = item.querySelector("summary");

      summary.addEventListener("click", (e) => {
        // dejamos que el navegador abra/cierre el que toca,
        // pero cerramos los demás antes
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  });
}

// aplica a educación y experiencia
makeAccordion('[data-accordion="edu"]');
makeAccordion('[data-accordion="exp"]');

// ==========================
// 2) Línea activa del menú según sección visible
// ==========================
const menuItems = [...document.querySelectorAll(".menu__item")];
const sections = menuItems
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

const rootScroll = document.querySelector(".pages");

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;

      const id = "#" + e.target.id;
      menuItems.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === id);
      });
    });
  },
  { root: rootScroll, threshold: 0.55 }
);

sections.forEach((sec) => io.observe(sec));

// ==========================
// 3) Dark mode (toggle + persistencia)
// ==========================
const modeBtn = document.getElementById("modeBtn");
const KEY = "cv-theme";

function setTheme(theme) {
  document.body.classList.toggle("theme-dark", theme === "dark");
  modeBtn.setAttribute("aria-pressed", theme === "dark");
  modeBtn.textContent = theme === "dark" ? "Claro" : "Oscuro";
  localStorage.setItem(KEY, theme);
}

const saved = localStorage.getItem(KEY);
setTheme(saved === "dark" ? "dark" : "light");

modeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.contains("theme-dark");
  setTheme(isDark ? "light" : "dark");
});

// ==========================
// 4) Animación entrada de secciones
// ==========================
const pages = document.querySelectorAll(".page");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { root: document.querySelector(".pages"), threshold: 0.3 }
);

pages.forEach((p) => sectionObserver.observe(p));

// ==========================
// 5) Cinta de imágenes: movimiento + destacar centro
// ==========================
const tape = document.getElementById("tape");
const track = document.getElementById("tapeTrack");

let x = 0;
let last = performance.now();
const speed = 0.045;

function loop(now) {
  const dt = now - last;
  last = now;

  x -= dt * speed;

  const half = track.scrollWidth / 2;
  if (Math.abs(x) >= half) x = 0;

  track.style.transform = `translateX(${x}px)`;

  // destacar imagen del centro
  const tapeRect = tape.getBoundingClientRect();
  const centerX = tapeRect.left + tapeRect.width / 2;

  const imgs = track.querySelectorAll(".tape__img");
  let best = null;
  let bestDist = Infinity;

  imgs.forEach((img) => {
    const r = img.getBoundingClientRect();
    const imgCenter = r.left + r.width / 2;
    const dist = Math.abs(centerX - imgCenter);

    if (dist < bestDist) {
      bestDist = dist;
      best = img;
    }
  });

  imgs.forEach((img) => img.classList.remove("is-center"));
  if (best) best.classList.add("is-center");

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);


