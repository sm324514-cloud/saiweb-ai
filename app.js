const TELEGRAM_URL = "https://t.me/k14584";

document.querySelectorAll(".js-telegram-link").forEach((link) => {
  link.href = TELEGRAM_URL;
  link.rel = "noopener";
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14, rootMargin: "0px 0px -48px 0px" }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

requestAnimationFrame(() => {
  document.querySelectorAll(".reveal").forEach((element) => {
    const rect = element.getBoundingClientRect();
    const isInView = rect.top < window.innerHeight - 40 && rect.bottom > 40;
    if (isInView) element.classList.add("visible");
  });
});

const header = document.querySelector(".site-header");
let scrollFrame = 0;

function paintHeader() {
  scrollFrame = 0;
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(paintHeader);
  },
  { passive: true }
);

paintHeader();
