const pages = {
  index: "Overview",
  setup: "Setup",
  workflow: "Workflow",
  architecture: "Architecture",
  docs: "Docs",
  contribute: "Contribute",
};
const active = location.pathname.split("/").pop().replace(".html", "") || "index";
const logo =
  '<a class="logo" href="index.html"><img width="34" height="39" src="assets/waypoint.svg" alt="">Waypoint</a>';
const links = Object.entries(pages)
  .map(([url, label]) => `<a href="${url}.html" ${active === url ? 'aria-current="page"' : ""}>${label}</a>`)
  .join("");
const github =
  '<a class="button github" href="https://github.com/dcsil/Hospital_Coordination"><i data-icon="github"></i>GitHub<i data-icon="arrow-up-right"></i></a>';
const launch = '<a class="button github primary" href="https://kinetic-ambulance-flow.vercel.app/" target="_blank" rel="noopener">Launch app <i data-icon="arrow-up-right"></i></a>';
const header = document.querySelector("#header");
header.innerHTML = `<div class="wrap bar">${logo}<nav id="navigation" aria-label="Main">${links}<a class="promo-nav" href="promo.html">Promotional video</a></nav><a class="button promo-button" href="promo.html"${active === "promo" ? ' aria-current="page"' : ""}><i data-icon="circle-play"></i>Promotional video</a>${["index", "setup"].includes(active) ? github : launch}
  <button id="toggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="navigation"><i data-icon="menu"></i><i data-icon="x"></i></button></div>`;
document.querySelector("#footer").innerHTML = `<div class="wrap">
  <div class="footer-top">${logo}<nav aria-label="Footer">${links}</nav></div>
  <div class="byline"><span>© Team Kinetic · <a href="https://github.com/dcsil/Hospital_Coordination">Application source</a></span><span>Research simulation only. Never use for clinical care or live dispatch.</span></div></div>`;
const toggle = document.querySelector("#toggle");
function setOpen(open) {
  toggle.setAttribute("aria-expanded", String(open));
  header.classList.toggle("open", open);
}
toggle.onclick = () => setOpen(!header.classList.contains("open"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header.classList.contains("open")) {
    setOpen(false);
    toggle.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!header.contains(e.target)) setOpen(false);
});
for (const block of document.querySelectorAll("pre")) {
  const button = document.createElement("button");
  button.className = "copy";
  button.setAttribute("aria-label", "Copy command");
  button.innerHTML = '<i data-icon="copy"></i>';
  block.append(button);
  button.onclick = async () => {
    const code = block.querySelector("code");
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.classList.add("done");
      button.setAttribute("aria-label", "Copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.setAttribute("aria-label", "Selected. Press Ctrl or Command + C");
    }
    setTimeout(() => {
      button.classList.remove("done");
      button.setAttribute("aria-label", "Copy command");
    }, 1800);
  };
}
for (const el of document.querySelectorAll("[data-icon]")) {
  el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[el.dataset.icon] + "</svg>";
}
for (const movie of document.querySelectorAll(".movie")) {
  const play = movie.querySelector("[data-play]");
  const video = movie.querySelector("video");
  video.controls = false;
  function start() {
    video.controls = true;
    play.hidden = true;
    video.play().catch(() => {
      play.hidden = false;
    });
  }
  play.onclick = start;
  movie.closest("section").querySelectorAll("[data-seek]").forEach((button) => {
    button.addEventListener("click", () => {
      const seek = () => { video.currentTime = Number(button.dataset.seek); };
      if (video.readyState > 0) seek();
      else video.addEventListener("loadedmetadata", seek, { once: true });
      movie.scrollIntoView({ block: "center" });
      start();
    });
  });
  video.onplay = () => (play.hidden = true);
  video.onended = () => {
    play.hidden = false;
    video.controls = false;
  };

}
const localNav = [...document.querySelectorAll('.toc a[href^="#"]')];
function updateHighlight() {
  const item =
    localNav.filter((a) => document.querySelector(a.hash)?.getBoundingClientRect().top < 148).pop() ||
    localNav[0];
  localNav.forEach((a) => a.classList.toggle("current", a === item));
}
if (localNav.length) {
  updateHighlight();
  addEventListener("scroll", updateHighlight, { passive: true });
}
