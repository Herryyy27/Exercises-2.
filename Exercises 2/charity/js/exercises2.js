const button = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

button.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  button.setAttribute("aria-expanded", open);
});

menu.addEventListener("click", () => {
  menu.classList.remove("open");
  button.setAttribute("aria-expanded", false);
});

document.getElementById("year").textContent = new Date().getFullYear();

// Headline and text follow the mouse (or finger)
const hero = document.querySelector(".hero");
const title = hero.querySelector("h1");
const intro = hero.querySelector("h1 + p");
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function move(x, y) {
  title.style.translate = `${x * 30}px ${y * 20}px`;
  intro.style.translate = `${x * 15}px ${y * 10}px`;
}

if (!still) {
  hero.addEventListener("pointermove", e => {
    const box = hero.getBoundingClientRect();
    move((e.clientX - box.left) / box.width - 0.5,
         (e.clientY - box.top) / box.height - 0.5);
  });
  hero.addEventListener("pointerleave", () => move(0, 0));
}

document.querySelector(".btn").addEventListener("click", () => {
  alert("Thank you for your support! Choose a cause below. (Demo only, no payment is made.)");
});
// Tabs: show only the section that was clicked
const sections = document.querySelectorAll("main > section");

function showTab() {
  const id = location.hash.slice(1);
  const found = [...sections].some(s => s.id === id);
  document.body.classList.toggle("tab", found);

  sections.forEach(s => {
    s.style.display = !found || s.id === id ? "" : "none";

    if (s.id === id && !still) {
      s.animate(
        [{ opacity: 0, transform: "translateY(120px) scale(0.6)", filter: "blur(12px)" },
         { opacity: 1, transform: "translateY(-15px) scale(1.04)", filter: "blur(0)", offset: 0.7 },
         { opacity: 1, transform: "none", filter: "blur(0)" }],
        { duration: 900, easing: "ease-out" }
      );

      s.querySelectorAll(":scope > div, article").forEach((card, i) => {
        card.animate(
          [{ opacity: 0, transform: "translateY(60px) rotate(-6deg)" },
           { opacity: 1, transform: "none" }],
          { duration: 600, delay: 300 + i * 200, easing: "ease-out", fill: "backwards" }
        );
      });
    }
  });

  if (found) window.scrollTo(0, 0);
}

window.addEventListener("hashchange", showTab);
showTab();

// Click "Helping Hands" to show everything again
const logo = document.querySelector("nav strong");
logo.style.cursor = "pointer";
logo.addEventListener("click", () => {
  location.hash = "";
  window.scrollTo(0, 0);
}); 
document.querySelectorAll("#menu a, .btn").forEach(link => {
  link.addEventListener("click", () => {
    if (link.hash === location.hash) showTab();
  });
});