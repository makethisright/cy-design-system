const buttons = document.querySelectorAll("button[data-param]");
const slot = document.getElementById("footmark");
const footmark = ReactDOM.createRoot(slot);

function update() {
  for (const b of buttons) b.setAttribute("aria-pressed", settings[b.dataset.param] === b.dataset.value);
  const t = (window.CY_THEMES || []).find((x) => x.id === document.documentElement.dataset.brand) || { id: "cy", wordmark: "Cradle", claim: null, mark: "cy/mark.svg" };
  const phrases = t.claim ? [t.claim, slot.dataset.page] : ["cy design system", slot.dataset.page];
  footmark.render(React.createElement(Cy.TextMark, { src: t.mark, label: t.wordmark, phrases }));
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
