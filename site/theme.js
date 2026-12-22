// Theme and mode come from the address (?theme=cyberacme&mode=light) and stick from page to page.
const settings = {
  theme: "cy",
  mode: "dark",
  ...JSON.parse(localStorage.getItem("cy-site")),
  ...Object.fromEntries(new URLSearchParams(location.search)),
};

function applyTheme(change) {
  Object.assign(settings, change);
  document.documentElement.dataset.theme = settings.mode;
  document.documentElement.dataset.brand = settings.theme;
  for (const link of document.querySelectorAll("link[data-brand-sheet]")) {
    link.disabled = link.dataset.brandSheet !== settings.theme;
  }
  localStorage.setItem("cy-site", JSON.stringify({ theme: settings.theme, mode: settings.mode }));
}
applyTheme();
