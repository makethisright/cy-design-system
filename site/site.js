const buttons = document.querySelectorAll("button[data-param]");
const slot = document.getElementById("footmark");
const footmark = ReactDOM.createRoot(slot);

function update() {
  for (const b of buttons) b.setAttribute("aria-pressed", settings[b.dataset.param] === b.dataset.value);
  footmark.render(React.createElement(Cy.TextMark, settings.theme === "cyberacme"
    ? { src: "cy-theme-cyberacme/mark.svg", label: "CyAc", phrases: ["Everything runs on CyberAcme", "Or nothing runs at all", slot.dataset.page] }
    : { src: "cy/mark.svg", label: "cy", phrases: ["Escape will page on-call", slot.dataset.page] }));
}

for (const b of buttons) {
  b.addEventListener("click", () => {
    const change = { [b.dataset.param]: b.dataset.value };
    applyTheme(change);
    document.querySelector("iframe")?.contentWindow.applyTheme(change);
    history.replaceState(null, "", location.pathname + location.hash);
    update();
  });
}
update();

const nav = document.getElementById("contents");
nav.scrollTop = nav.querySelector("[aria-current]").offsetTop - nav.clientHeight / 2;

// The section in view gets the heavy tick in the table of contents.
const links = [...document.querySelectorAll(".cy-toc a")];
const headings = links.map((a) => document.getElementById(a.hash.slice(1)));
function markSection() {
  const current = headings.findLastIndex((el) => el.getBoundingClientRect().top < 120);
  links.forEach((a, i) => (i === current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
}
if (links.length) {
  addEventListener("scroll", markSection, { passive: true });
  markSection();
}
