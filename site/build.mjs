// Builds _site/: one page per component and package, from their READMEs and previews.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { Marked } from "marked";
import React, { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";

globalThis.window = { React };
await import("../packages/cy/components/bundle.js");
const Cy = window.Cy;

const root = new URL("../", import.meta.url);
const out = new URL("_site/", root);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const html = (markup) => ({ dangerouslySetInnerHTML: { __html: markup } });

const GROUPS = ["Actions", "Inputs", "Containers", "Navigation", "Data", "Status", "Conversation", "Reading", "Decoration"];

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const [from, to] of [
  ["packages/cy/tokens.css", "cy/tokens.css"],
  ["packages/cy/assets/mark.svg", "cy/mark.svg"],
  ["packages/cy/components/bundle.css", "cy/bundle.css"],
  ["packages/cy/components/bundle.js", "cy/bundle.js"],
  ["packages/cy-theme-cyberacme/theme.css", "cy-theme-cyberacme/theme.css"],
  ["packages/cy-theme-cyberacme/tokens.css", "cy-theme-cyberacme/tokens.css"],
  ["packages/cy-theme-cyberacme/assets/mark.svg", "cy-theme-cyberacme/mark.svg"],
  ["packages/cy-theme-cyberacme/fonts", "cy-theme-cyberacme/fonts"],
  ["node_modules/react/umd/react.production.min.js", "react.js"],
  ["node_modules/react-dom/umd/react-dom.production.min.js", "react-dom.js"],
  ["site/preview.js", "preview.js"],
  ["site/site.css", "site.css"],
  ["site/site.js", "site.js"],
  ["site/theme.js", "theme.js"],
]) {
  cpSync(new URL(from, root), new URL(to, out), { recursive: true });
}

const document = (title, head, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="stylesheet" href="cy/tokens.css">
<link rel="stylesheet" href="cy-theme-cyberacme/theme.css" id="cyberacme" disabled>
<script src="theme.js"></script>
<link rel="stylesheet" href="cy/bundle.css">
<script src="react.js"></script>
<script src="react-dom.js"></script>
<script src="cy/bundle.js"></script>
${head}
</head>
${body}
</html>
`;

// A README becomes a title, a lead (its first paragraph) and prose with linked headings.
function readme(path) {
  const toc = [];
  const renderer = {
    heading({ tokens, depth, text }) {
      const id = text.toLowerCase().replace(/[^\w]+/g, "-");
      toc.push({ label: text, href: `#${id}`, sub: depth > 2 });
      return renderToStaticMarkup(h(Cy.Heading, { id, level: depth }, h("span", html(this.parser.parseInline(tokens)))));
    },
    link({ href, tokens }) {
      const page = href.replace(/^\.\.\/([\w-]+)$/, (_, name) => (name === "cy" ? "index.html" : `${name}.html`));
      return `<a href="${page}">${this.parser.parseInline(tokens)}</a>`;
    },
  };
  const md = new Marked({ renderer });
  const { title, lead, body } = read(path).match(/^(?:# (?<title>.+)\n+)?(?<lead>.+)\n+(?<body>[^]*)/).groups;
  return { title, lead: md.parseInline(lead), body: md.parse(body), toc };
}

const components = readdirSync(new URL("packages/cy/components/", root), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => {
    const dir = `packages/cy/components/${name}`;
    const preview = read(`${dir}/preview.html`);
    const card = Object.fromEntries([...preview.split("\n", 1)[0].matchAll(/(\w+)=(?:"([^"]*)"|(\d+))/g)].map((m) => [m[1], m[2] ?? m[3]]));
    writeFileSync(new URL(`${name}.preview.html`, out), document(name, `<style>body { margin: 0; background: var(--bg); }</style>`, `<body>\n<script src="preview.js"></script>\n${preview}</body>`));
    return { ...card, ...readme(`${dir}/README.md`), title: name, href: `${name}.html` };
  });

const packages = [
  { ...readme("packages/cy/README.md"), group: "Packages", href: "index.html" },
  { ...readme("packages/cy-theme-cyberacme/README.md"), group: "Packages", href: "cy-theme-cyberacme.html" },
];
const pages = [...packages, ...GROUPS.flatMap((group) => components.filter((c) => c.group === group))];
const missing = components.filter((c) => !pages.includes(c));
if (missing.length) throw new Error(`no such group: ${missing.map((c) => `${c.title} (${c.group})`).join(", ")}`);

const groups = ["Packages", ...GROUPS].map((label) => ({
  label,
  items: pages.filter((p) => p.group === label).map((p) => ({ label: p.title, href: p.href })),
}));
const logo = (path, cls) => read(path).replace("<svg ", `<svg class="site-logo ${cls}" aria-hidden="true" `);
const logos = logo("packages/cy/assets/mark.svg", "cy-only") + logo("packages/cy-theme-cyberacme/assets/mark.svg", "cyberacme-only");

const toggle = (param, value, label) => h("button", { type: "button", className: "cy-btn cy-btn--s", "data-param": param, "data-value": value }, label);

pages.forEach((page, i) => {
  const isPackage = page.group === "Packages";
  const siblings = pages.filter((p) => p.group === page.group);
  const link = (p) => p && { label: p.title, href: p.href };
  const place = siblings.indexOf(page) + 1;

  const body = h("body", { className: "cy-page" },
    h("header", { className: "cy-topbar" },
      h("a", { className: "cy-topbar__name", href: "index.html" },
        h("span", { style: { display: "contents" }, ...html(logos) }),
        h("span", { className: "cyberacme-only" }, "CyAc"), h("span", { className: "cy-only" }, "cy")),
      h("a", { className: "cy-topbar__contents", href: "#contents" }, "Contents"),
      h("a", { href: "https://github.com/makethisright/cy-design-system" }, "GitHub"),
      h("div", { className: "cy-topbar__end" },
        h("div", { className: "site-toggle", role: "group", "aria-label": "Theme" }, toggle("theme", "cy", "cy"), toggle("theme", "cyberacme", "CyberAcme")),
        h("div", { className: "site-toggle", role: "group", "aria-label": "Mode" }, toggle("mode", "dark", "Dark"), toggle("mode", "light", "Light")))),
    h("div", { className: "cy-railhost cy-railhost--docs" },
      h(Cy.EdgeRail, { name: page.title, index: place, count: siblings.length }),
      h("div", { className: "cy-layout-docs" },
        h(Cy.NavTree, { id: "contents", groups, current: page.href }),
        h("main", null,
          h(Cy.PageHead, {
            accent: true,
            title: page.title,
            crumbs: [{ label: isPackage ? "Packages" : "Components" }, ...(isPackage ? [] : [{ label: page.group }])],
            lead: h("span", html(page.lead)),
            meta: isPackage ? [{ label: "Folder", value: `packages/${page.title}` }] : [{ label: "Global", value: `window.Cy.${page.title}` }],
          }),
          isPackage ? null : h("div", null,
            page.subtitle ? h("p", { className: "cy-mark site-subtitle" }, page.subtitle) : null,
            h("iframe", { src: `${page.title}.preview.html`, title: `${page.title} preview`, height: page.height })),
          h(Cy.Prose, { as: "article", ...html(page.body) }),
          h(Cy.Pager, { prev: link(pages[i - 1]), next: link(pages[i + 1]) })),
        page.toc.length > 2 ? h(Cy.PageToc, { items: page.toc }) : null)),
    h(Cy.SiteFoot, { mark: h("div", { id: "footmark", "data-page": page.title }) },
      h(Cy.SequenceLog, {
        tag: `${page.group} / ${page.title}`,
        lines: [{ label: "tokens.css" }, { label: "bundle.css" }, { label: "bundle.js" }, { label: "Page", value: `${String(i + 1).padStart(2, "0")} / ${pages.length}` }],
      }),
      h("div", { className: "cyberacme-only" }, h("p", null, "Everything runs on CyberAcme."), h("p", null, "Or nothing runs at all.")),
      h("div", { className: "cy-only" }, h("p", null, "Escape will page on-call."))));

  writeFileSync(
    new URL(page.href, out),
    document(`${page.title} · cy design system`, `<link rel="stylesheet" href="site.css">\n<script src="site.js" defer></script>`, renderToStaticMarkup(body)),
  );
});
