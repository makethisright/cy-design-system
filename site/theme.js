// Theme and mode come from the address (?theme=cyberacme&mode=light) and stick from page to page.
const lockedTheme = document.documentElement.dataset.brandLock;
const params = Object.fromEntries(new URLSearchParams(location.search));
if (lockedTheme) delete params.theme;
const settings = {
  theme: "cy",
  mode: "dark",
  ...JSON.parse(localStorage.getItem("cy-site")),
  ...params,
};

function applyTheme(change) {
  Object.assign(settings, change);
  const brand = lockedTheme || settings.theme;
  document.documentElement.dataset.theme = settings.mode;
  document.documentElement.dataset.brand = brand;
  for (const link of document.querySelectorAll("link[data-brand-sheet]")) {
    link.disabled = link.dataset.brandSheet !== brand;
  }
  localStorage.setItem("cy-site", JSON.stringify({ theme: settings.theme, mode: settings.mode }));
}
applyTheme();
