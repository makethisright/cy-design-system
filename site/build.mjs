// Builds _site/: one page per component and package, from their READMEs and previews.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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

const themes = readdirSync(new URL("packages/", root), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => {
    const pkg = JSON.parse(read(`packages/${name}/package.json`));
    if (!pkg.theme) return null;
    const { id, wordmark, claim = null, mark = null, lockup = null } = pkg.theme;
    const hasStylesheet = existsSync(new URL(`packages/${name}/theme.css`, root));
    const hasFonts = existsSync(new URL(`packages/${name}/fonts`, root));
    return { dir: name, id, wordmark, claim, mark, lockup, hasStylesheet, hasFonts };
  })
  .filter(Boolean)
  .sort((a, b) => (a.id === "cy" ? -1 : b.id === "cy" ? 1 : a.id.localeCompare(b.id)));

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const [from, to] of [
  ["packages/cy/tokens.css", "cy/tokens.css"],
  ["packages/cy/theme.css", "cy/theme.css"],
  ["packages/cy/fonts", "cy/fonts"],
  ["packages/cy/assets/mark.svg", "cy/mark.svg"],
  ["packages/cy/assets/lockup.svg", "cy/lockup.svg"],
  ["packages/cy/components/bundle.css", "cy/bundle.css"],
  ["packages/cy/components/bundle.js", "cy/bundle.js"],
  ["node_modules/react/umd/react.production.min.js", "react.js"],
  ["node_modules/react-dom/umd/react-dom.production.min.js", "react-dom.js"],
  ["site/preview.js", "preview.js"],
  ["site/site.css", "site.css"],
  ["site/site.js", "site.js"],
  ["site/theme.js", "theme.js"],
]) {
  cpSync(new URL(from, root), new URL(to, out), { recursive: true });
}
for (const t of themes) {
  if (t.id === "cy") continue;
  cpSync(new URL(`packages/${t.dir}/tokens.css`, root), new URL(`${t.dir}/tokens.css`, out));
  if (t.hasStylesheet) cpSync(new URL(`packages/${t.dir}/theme.css`, root), new URL(`${t.dir}/theme.css`, out));
  if (t.mark) cpSync(new URL(`packages/${t.dir}/${t.mark}`, root), new URL(`${t.dir}/mark.svg`, out));
  if (t.lockup) cpSync(new URL(`packages/${t.dir}/${t.lockup}`, root), new URL(`${t.dir}/lockup.svg`, out));
  if (t.hasFonts) cpSync(new URL(`packages/${t.dir}/fonts`, root), new URL(`${t.dir}/fonts`, out), { recursive: true });
}

const themeLinks = themes
  .filter((t) => t.id !== "cy")
  .map((t) => `<link rel="stylesheet" href="${t.dir}/${t.hasStylesheet ? "theme.css" : "tokens.css"}" data-brand-sheet="${t.id}" disabled>`)
  .join("\n");
const brandCss = themes.map((t) => `html[data-brand="${t.id}"] [data-brand-only="${t.id}"] { display: contents; }`).join("\n");
const themeManifest = JSON.stringify(themes.map(({ id, wordmark, claim, mark, lockup, dir }) => ({
  id,
  wordmark,
  claim,
  mark: mark ? `${dir}/mark.svg` : "cy/mark.svg",
  lockup: lockup ? `${dir}/lockup.svg` : null,
})));

const document = (title, head, body, lockedTheme = null) => `<!doctype html>
<html lang="en"${lockedTheme ? ` data-brand-lock="${lockedTheme}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="stylesheet" href="cy/theme.css">
${themeLinks}
<style>${brandCss}</style>
<script>window.CY_THEMES = ${themeManifest};</script>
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
      const page = href
        .replace(/^\.\.\/([\w-]+)$/, (_, name) => (name === "cy" ? "index.html" : `${name}.html`))
        .replace(/^(?:\.\/)?COPY\.md$/, "copy.html")
        .replace(/^components\/([\w-]+)(?:\/README\.md)?$/, "$1.html");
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

const packages = themes.map((t) => ({
  ...readme(`packages/${t.dir}/README.md`),
  group: "Packages",
  href: t.id === "cy" ? "index.html" : `${t.dir}.html`,
  lockedTheme: t.id === "cy" ? null : t.id,
}));
const guides = [
  {
    ...readme("packages/cy/COPY.md"),
    group: "Guides",
    href: "copy.html",
    source: "packages/cy/COPY.md",
    lockedTheme: null,
  },
];
const pages = [...packages, ...guides, ...GROUPS.flatMap((group) => components.filter((c) => c.group === group))];
const missing = components.filter((c) => !pages.includes(c));
if (missing.length) throw new Error(`no such group: ${missing.map((c) => `${c.title} (${c.group})`).join(", ")}`);

const groups = ["Packages", "Guides", ...GROUPS].map((label) => ({
  label,
  items: pages.filter((p) => p.group === label).map((p) => ({ label: p.title, href: p.href })),
}));
const logos = Object.fromEntries(
  themes.filter((t) => t.mark).map((t) => [t.id, read(`packages/${t.dir}/${t.mark}`).replace("<svg ", '<svg class="site-logo" aria-hidden="true" ')]),
);
const lockups = Object.fromEntries(
  themes.filter((t) => t.lockup).map((t) => [t.id, read(`packages/${t.dir}/${t.lockup}`).replace("<svg ", `<svg class="site-lockup" role="img" aria-label="${t.wordmark}" `)]),
);

const toggle = (param, value, label) => h("button", { type: "button", className: "cy-btn cy-btn--s", "data-param": param, "data-value": value }, label);

function minifiedSize(path) {
  let text = read(path).replace(/\/\*[\s\S]*?\*\//g, "");
  if (path.endsWith(".js")) text = text.replace(/(^|[^:\\])\/\/.*/gm, "$1");
  text = text.replace(/\s+/g, " ").replace(/\s*([{}():;,=<>!&|?+\-*/[\]])\s*/g, "$1").replace(/;}/g, "}").trim();
  const bytes = Buffer.byteLength(text, "utf8");
  return bytes < 1024 ? `~${bytes} B` : `~${(bytes / 1024).toFixed(1)} KB`;
}

const footerAssets = [
  { label: "tokens.css", value: minifiedSize("packages/cy/tokens.css") },
  { label: "bundle.css", value: minifiedSize("packages/cy/components/bundle.css") },
  { label: "bundle.js", value: minifiedSize("packages/cy/components/bundle.js") },
];

pages.forEach((page, i) => {
  const isPackage = page.group === "Packages";
  const isGuide = page.group === "Guides";
  const siblings = pages.filter((p) => p.group === page.group);
  const link = (p) => p && { label: p.title, href: p.href };
  const place = siblings.indexOf(page) + 1;

  const body = h("body", { className: "cy-page" },
    h("header", { className: "cy-topbar" },
      h("a", { className: "cy-topbar__name", href: "index.html" },
        ...themes.map((t) => h("span", { key: t.id, "data-brand-only": t.id },
          lockups[t.id]
            ? h("span", { style: { display: "contents" }, ...html(lockups[t.id]) })
            : [
                logos[t.id] ? h("span", { key: "mark", style: { display: "contents" }, ...html(logos[t.id]) }) : null,
                h("span", { key: "wordmark" }, t.wordmark),
              ]))),
      h("a", { className: "cy-topbar__contents", href: "#contents" }, "Contents"),
      h("a", { href: "https://github.com/makethisright/cy-design-system" }, "GitHub"),
      h("div", { className: "cy-topbar__end" },
        page.lockedTheme ? null : h("div", { className: "site-toggle", role: "group", "aria-label": "Theme" }, ...themes.map((t) => toggle("theme", t.id, t.wordmark))),
        h("div", { className: "site-toggle", role: "group", "aria-label": "Mode" }, toggle("mode", "dark", "Dark"), toggle("mode", "light", "Light")))),
    h("div", { className: "cy-railhost cy-railhost--docs" },
      h(Cy.EdgeRail, { name: page.title, index: place, count: siblings.length }),
      h("div", { className: "cy-layout-docs" },
        h(Cy.NavTree, { id: "contents", groups, current: page.href }),
        h("main", null,
          h(Cy.PageHead, {
            accent: true,
            title: page.title,
            crumbs: [{ label: isPackage ? "Packages" : isGuide ? "Guides" : "Components" }, ...(isPackage || isGuide ? [] : [{ label: page.group }])],
            lead: h("span", html(page.lead)),
            meta: isPackage
              ? [{ label: "Folder", value: `packages/${page.title}` }]
              : isGuide
                ? [{ label: "File", value: page.source }]
                : [{ label: "Global", value: `window.Cy.${page.title}` }],
          }),
          isPackage || isGuide ? null : h("div", null,
            page.subtitle ? h("p", { className: "cy-mark site-subtitle" }, page.subtitle) : null,
            h("iframe", { src: `${page.title}.preview.html`, title: `${page.title} preview`, height: page.height })),
          h(Cy.Prose, { as: "article", ...html(page.body) }),
          h(Cy.Pager, { prev: link(pages[i - 1]), next: link(pages[i + 1]) })),
        page.toc.length > 2 ? h(Cy.PageToc, { items: page.toc }) : null)),
    h(Cy.SiteFoot, { mark: h("div", { id: "footmark", "data-page": page.title }) },
      h(Cy.SequenceLog, {
        tag: `${page.group} / ${page.title}`,
        lines: [...footerAssets, { label: "Page", value: `${String(i + 1).padStart(2, "0")} / ${pages.length}` }],
      }),
      ...themes.filter((t) => t.claim).map((t) => h("div", { key: t.id, "data-brand-only": t.id }, h("p", null, `${t.claim}.`)))));

  writeFileSync(
    new URL(page.href, out),
    document(`${page.title} · cy design system`, `<link rel="stylesheet" href="site.css">\n<script src="site.js" defer></script>`, renderToStaticMarkup(body), page.lockedTheme),
  );
});
