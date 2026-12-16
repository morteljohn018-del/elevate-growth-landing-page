// ===== MOBILE MENU =====
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

document.getElementById("year").textContent = new Date().getFullYear();

// Placeholder social links do nothing until you add real URLs in index.html
document.querySelectorAll("[data-demo]").forEach(a =>
  a.addEventListener("click", e => { if (a.getAttribute("href") === "#") e.preventDefault(); }));

// ===== CASE STUDY BAR CHARTS =====
// Reads numbers from data-bars in index.html (illustrative sample data).
document.querySelectorAll(".chart").forEach(chart => {
  chart.dataset.bars.split(",").forEach(v => {
    const bar = document.createElement("i");
    bar.dataset.h = v;
    bar.style.height = "0%";
    chart.appendChild(bar);
  });
});

// ===== FAQ ACCORDION =====
document.querySelectorAll(".q button").forEach(btn => {
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", !open);
    document.getElementById(btn.getAttribute("aria-controls")).hidden = open;
  });
});

// ===== PRICING BUTTONS: pre-fill the form message =====
document.querySelectorAll("[data-plan]").forEach(btn => {
  btn.addEventListener("click", () => {
    const box = document.getElementById("message");
    if (!box.value) box.value = "I'm interested in the " + btn.dataset.plan + " package.";
  });
});

// ===== SCROLL ANIMATIONS, COUNT-UP, CHART GROWTH =====
document.documentElement.classList.add("js");
document.querySelectorAll(".sec h2, .intro, .box, .case, .quote, .steps li, .why li, .solution, .problems li, .metrics div")
  .forEach((el, i) => { el.classList.add("reveal"); el.style.setProperty("--d", (i % 3) * 0.1 + "s"); });

function countUp(el) {
  const target = +el.dataset.count, suffix = el.dataset.suffix || "";
  let n = 0;
  const timer = setInterval(() => {
    n++;
    el.textContent = Math.round(target * n / 40) + suffix;
    if (n >= 40) clearInterval(timer);
  }, 30);
}
const seen = new IntersectionObserver((entries, obs) => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add("in");
    el.querySelectorAll("[data-count]").forEach(countUp);
    el.querySelectorAll(".chart i").forEach(b => b.style.height = b.dataset.h + "%");
    obs.unobserve(el);
  });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal").forEach(el => seen.observe(el));
// Charts are inside .case cards, which are observed above.

// ===== CONTACT FORM VALIDATION =====
// Demo only: nothing is sent anywhere.
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");
form.addEventListener("submit", e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach(f => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value.trim()));
    f.classList.toggle("invalid", bad);
    if (bad) ok = false;
  });
  if (!ok) {
    msg.textContent = "Please complete every field with a valid email address.";
    msg.className = "form-msg error";
    return;
  }
  msg.textContent = "Thank you! This is a demo, so your request was not actually sent.";
  msg.className = "form-msg ok";
  form.reset();
});
