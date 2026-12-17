// Yil
document.getElementById("year").textContent = new Date().getFullYear();

// Mavzu (dark / light) — tanlov saqlanadi
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.dataset.theme = savedTheme;
document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});

// Navbar: scroll effekti
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobil menyu
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
const toggleMenu = (open) => {
  navLinks.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
};
burger.addEventListener("click", () => toggleMenu(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

// Yozilayotgan matn effekti
const roles = ["Full-stack dasturchi", "Node.js developer", "Python developer", "UI/UX dizayner", "Frontend (HTML/CSS) ustasi"];
const typed = document.getElementById("typed");
let ri = 0, ci = 0, deleting = false;
(function type() {
  const word = roles[ri];
  typed.textContent = word.slice(0, ci);
  if (!deleting && ci < word.length) ci++;
  else if (deleting && ci > 0) ci--;
  else if (!deleting) { deleting = true; return setTimeout(type, 1600); }
  else { deleting = false; ri = (ri + 1) % roles.length; }
  setTimeout(type, deleting ? 40 : 85);
})();

// Scroll paytida paydo bo'lish + raqamlarni sanash
const countUp = (el) => {
  const target = +el.dataset.count;
  const start = performance.now();
  const step = (t) => {
    const p = Math.min((t - start) / 1400, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("visible");
    e.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  io.observe(el);
});

// Faol bo'limni menyuda belgilash
const links = [...navLinks.querySelectorAll('a[href^="#"]')];
const sectionIo = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${e.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach((s) => sectionIo.observe(s));

// Loyihalarni filtrlash
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".project").forEach((p) => {
      const show = f === "all" || p.dataset.cat.split(" ").includes(f);
      p.classList.toggle("hide", !show);
      if (show) p.classList.add("visible");
    });
  });
});

// Aloqa formasi: tekshirish va email orqali yuborish
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach((f) => {
    const valid = f.value.trim() && (f.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
    f.classList.toggle("invalid", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    note.textContent = "Iltimos, barcha maydonlarni to'g'ri to'ldiring.";
    note.className = "form-note err";
    return;
  }
  const { name, email, message } = Object.fromEntries(new FormData(form));
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:asaloy@example.com?subject=${encodeURIComponent("Portfolio orqali xabar")}&body=${body}`;
  note.textContent = "Rahmat! Email ilovangiz ochildi ✨";
  note.className = "form-note ok";
  form.reset();
});
