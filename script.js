// ===== Technologies =====
const DEVICON = "assets/icons/devicon";
const TECH = [
  // Langages
  { name: "Python", cat: "lang", icon: `${DEVICON}/python/python-original.svg` },
  { name: "Java", cat: "lang", icon: `${DEVICON}/java/java-original.svg` },
  { name: "C / C++", cat: "lang", icon: `${DEVICON}/cplusplus/cplusplus-original.svg` },
  { name: "Matlab", cat: "lang", icon: `${DEVICON}/matlab/matlab-original.svg` },
  { name: "SQL", cat: "lang", icon: `${DEVICON}/azuresqldatabase/azuresqldatabase-original.svg` },
  { name: "HTML / CSS", cat: "lang", icon: `${DEVICON}/html5/html5-original.svg` },
  // IA & Data
  { name: "PyTorch", cat: "ml", icon: `${DEVICON}/pytorch/pytorch-original.svg` },
  { name: "scikit-learn", cat: "ml", icon: `${DEVICON}/scikitlearn/scikitlearn-original.svg` },
  { name: "NumPy", cat: "ml", icon: `${DEVICON}/numpy/numpy-original.svg` },
  { name: "Pandas", cat: "ml", icon: `${DEVICON}/pandas/pandas-original.svg` },
  { name: "Matplotlib", cat: "ml", icon: `${DEVICON}/matplotlib/matplotlib-original.svg` },
  { name: "Seaborn", cat: "ml", icon: "assets/logos/seaborn.png?v=7" },
  { name: "Apache Spark", cat: "ml", icon: `${DEVICON}/apachespark/apachespark-original.svg` },
  { name: "Hadoop", cat: "ml", icon: `${DEVICON}/hadoop/hadoop-original.svg` },
  { name: "OpenClaw", cat: "ml", icon: "assets/logos/openclaw.png?v=7" },
  // Frameworks
  { name: "Spring Boot", cat: "fw", icon: `${DEVICON}/spring/spring-original.svg` },
  { name: "Django", cat: "fw", icon: `${DEVICON}/django/django-plain.svg` },
  { name: "Next.js", cat: "fw", icon: `${DEVICON}/nextjs/nextjs-original.svg` },
  { name: "Payload CMS", cat: "fw", icon: "assets/logos/payload.png?v=7" },
  // Bases de données
  { name: "PostgreSQL", cat: "db", icon: `${DEVICON}/postgresql/postgresql-original.svg` },
  { name: "MySQL", cat: "db", icon: `${DEVICON}/mysql/mysql-original.svg` },
  { name: "SQLite", cat: "db", icon: `${DEVICON}/sqlite/sqlite-original.svg` },
  { name: "MongoDB", cat: "db", icon: `${DEVICON}/mongodb/mongodb-original.svg` },
  { name: "Firebase", cat: "db", icon: `${DEVICON}/firebase/firebase-original.svg` },
];

const grid = document.getElementById("techGrid");
const fallback = (t) => {
  const s = document.createElement("div");
  s.className = "tech-fallback";
  s.textContent = t.short || t.name.slice(0, 2);
  return s;
};
TECH.forEach((t) => {
  const el = document.createElement("div");
  el.className = "tech";
  el.dataset.cat = t.cat;
  if (t.icon) {
    const img = document.createElement("img");
    img.src = t.icon;
    img.alt = "";
    img.loading = "lazy";
    img.onerror = () => img.replaceWith(fallback(t));
    el.appendChild(img);
  } else {
    el.appendChild(fallback(t));
  }
  const label = document.createElement("span");
  label.textContent = t.name;
  el.appendChild(label);
  grid.appendChild(el);
});

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const f = tab.dataset.filter;
    grid.querySelectorAll(".tech").forEach((el) => {
      el.classList.toggle("hide", f !== "all" && el.dataset.cat !== f);
    });
  });
});

// ===== Mobile menu =====
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// ===== Active nav link =====
const sections = [...document.querySelectorAll("main section[id]")];
const links = [...navLinks.querySelectorAll("a")];
const setActive = () => {
  const y = window.scrollY + 140;
  let current = sections[0].id;
  sections.forEach((s) => { if (s.offsetTop <= y) current = s.id; });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1].id;
  links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${current}`));
};
window.addEventListener("scroll", setActive, { passive: true });
setActive();

// ===== Contact form (mailto) =====
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = `${d.get("subject")} — ${d.get("name")}`;
  const body = `${d.get("message")}\n\n—\n${d.get("name")}\n${d.get("email")}`;
  window.location.href = `mailto:dongmowell@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById("formNote").textContent = "Merci ! Votre messagerie va s'ouvrir pour envoyer le message.";
});

document.getElementById("year").textContent = new Date().getFullYear();

// ===== QR code dialog =====
const qrDialog = document.getElementById("qrDialog");
const qrCopyLabel = document.getElementById("qrCopyLabel");
const qrCopyIco = document.querySelector(".qr-copy-ico");
const ICON_COPY = `<svg class="i" aria-hidden="true"  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
const ICON_CHECK = `<svg class="i" aria-hidden="true"  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ><path d="M20 6 9 17l-5-5"/></svg>`;
const PORTFOLIO_URL = "https://wel1s.github.io/wilson-keugue-portefolio/";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.getElementById("qrOpen").addEventListener("click", () => {
  qrDialog.classList.remove("closing");
  qrDialog.showModal();
});

const closeQr = () => {
  if (!qrDialog.open || qrDialog.classList.contains("closing")) return;
  qrDialog.classList.add("closing");
  const done = () => { qrDialog.classList.remove("closing"); qrDialog.close(); };
  // Short exit animation, but never wait on it if it cannot play.
  setTimeout(done, reduceMotion.matches ? 150 : 180);
};
document.getElementById("qrClose").addEventListener("click", closeQr);
// Click on the backdrop closes the dialog
qrDialog.addEventListener("click", (e) => { if (e.target === qrDialog) closeQr(); });
// Escape: keyboard action, close immediately (no animation)
qrDialog.addEventListener("cancel", () => qrDialog.classList.remove("closing"));

document.getElementById("qrCopy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(PORTFOLIO_URL);
    qrCopyLabel.textContent = "Lien copié";
    qrCopyIco.innerHTML = ICON_CHECK;
  } catch {
    qrCopyLabel.textContent = PORTFOLIO_URL;
  }
  setTimeout(() => { qrCopyLabel.textContent = "Copier le lien"; qrCopyIco.innerHTML = ICON_COPY; }, 2000);
});
