// Paste the Microsoft Store link here once the app is approved. Both buttons then switch on.
const STORE_URL = "";

if (STORE_URL) {
  document.querySelectorAll("[data-store]").forEach((button) => {
    button.href = STORE_URL;
    button.removeAttribute("aria-disabled");
    button.textContent = "Get it from Microsoft Store";
  });
}

const menu = document.getElementById("menu");
const links = document.getElementById("links");
function openMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
if (menu) {
  menu.addEventListener("click", () => openMenu(!links.classList.contains("open")));
  links.addEventListener("click", () => openMenu(false));
  document.addEventListener("keydown", (event) => event.key === "Escape" && openMenu(false));
}

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window) {
  const rise = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      rise.unobserve(entry.target);
    });
  });
  document.querySelectorAll("main > section").forEach((section) => {
    if (section.classList.contains("tagline") || section.getBoundingClientRect().top < innerHeight) return;
    section.classList.add("reveal");
    rise.observe(section);
  });

  // The tagline lights up one word at a time as each crosses a line two thirds down the screen.
  const tagline = document.querySelector(".tagline");
  if (tagline && !still) {
    const queue = [];
    let running = false;
    const next = () => {
      const word = queue.shift();
      running = Boolean(word);
      if (word) {
        word.classList.add("on");
        setTimeout(next, 80);
      }
    };
    const light = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const passed = entry.isIntersecting || entry.boundingClientRect.top < 0;
        if (!passed) return;
        light.unobserve(entry.target);
        queue.push(entry.target);
        if (!running) next();
      });
    }, { rootMargin: "0px 0px -33% 0px" });
    tagline.querySelectorAll("h2").forEach((line) => {
      const words = line.textContent.trim().split(/\s+/);
      line.setAttribute("aria-label", words.join(" "));
      line.textContent = "";
      words.forEach((text) => {
        const span = document.createElement("span");
        span.className = "word";
        span.setAttribute("aria-hidden", "true");
        span.textContent = text;
        line.append(span, " ");
        light.observe(span);
      });
    });
    tagline.classList.add("ready");
  }
}
