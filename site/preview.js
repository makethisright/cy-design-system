// Previews that open on load would take the focus and scroll the page to themselves.
let touched = false;
for (const event of ["pointerdown", "keydown"]) addEventListener(event, () => { touched = true; }, { capture: true, once: true });
for (const [proto, method] of [[HTMLElement.prototype, "focus"], [Element.prototype, "scrollIntoView"]]) {
  const original = proto[method];
  proto[method] = function (options) {
    if (touched) original.call(this, options);
  };
}

// Grow the iframe when the preview is taller than its card.
if (frameElement) {
  new ResizeObserver(() => { frameElement.height = document.documentElement.scrollHeight; }).observe(document.body);
}
