import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { parse } from "parse5";
import { renderSite, servedAsset } from "./render-site.mjs";
import { site } from "./site.mjs";

const inputs = {
  manifest: JSON.parse(await readFile("sources.json", "utf8")),
  catalog: JSON.parse(await readFile("sources/standard/profile/catalog.json", "utf8")),
  readme: await readFile("sources/cli/README.md", "utf8"),
  appReadme: site.sources.app ? await readFile("sources/app/README.md", "utf8") : undefined,
  reference: await readFile("sources/cli/Documentation/Reference/CLI.md", "utf8"),
  demoSvgs: {
    light: await readFile("sources/cli/.github/assets/terminal/terminal-light.svg", "utf8"),
    dark: await readFile("sources/cli/.github/assets/terminal/terminal-dark.svg", "utf8"),
  },
};

const RAW = "https://raw.githubusercontent.com";
const STANDARD = site.sources.standard.repository;
const CLI = site.sources.cli.repository;

for (const url of [
  `${RAW}/${STANDARD}/HEAD/profile/assets/icon.png" onerror="alert(1)`,
  `${RAW}/${STANDARD}/HEAD/profile/assets/missing.png`,
  `${RAW}/${CLI}/HEAD/profile/assets/icon.png`,
  `${RAW}/${STANDARD}/HEAD/.github/design/fonts/GoogleSansCode[MONO,wght].woff2`,
  "https://example.com/icon.png",
  "../assets/icon.png",
  `${RAW}/${STANDARD}/HEAD/profile/assets/%E0%A4%A.png`,
]) {
  test(`rejects a catalog image that is not a vendored raw GitHub file: ${url}`, () => {
    for (const place of ["mark", "icon"]) {
      const candidate = structuredClone(inputs);
      if (place === "mark") candidate.catalog.mark = url;
      else candidate.catalog.groups[0].repositories[0].icon = url;
      assert.throws(
        () => renderSite(candidate),
        /Catalog image must be a vendored raw GitHub file/,
      );
    }
  });
}

for (const url of [
  "javascript:alert(1)",
  "http://example.com/",
  "/relative",
  "//example.com/",
  "https://",
]) {
  test(`rejects catalog links without an absolute HTTPS URL: ${url}`, () => {
    const candidate = structuredClone(inputs);
    candidate.catalog.navigation.contributing.url = url;
    assert.throws(() => renderSite(candidate), /Catalog navigation URL.*absolute https:/);
    const maintained = structuredClone(inputs);
    maintained.catalog.maintainer.url = url;
    assert.throws(() => renderSite(maintained), /Catalog maintainer URL.*absolute https:/);
  });
}

for (const value of ["bad/name", 'bad"name', "bad?name", "", null, 123]) {
  test(`rejects an invalid GitHub organization or repository name: ${JSON.stringify(value)}`, () => {
    const candidate = structuredClone(inputs);
    candidate.catalog.organization.login = value;
    assert.throws(() => renderSite(candidate), /Invalid catalog organization/);
    candidate.catalog.organization.login = inputs.catalog.organization.login;
    candidate.catalog.groups.at(-1).repositories.at(-1).name = value;
    assert.throws(() => renderSite(candidate), /Invalid catalog repository name/);
  });
}

test("renders repository outcomes as escaped plain text", () => {
  const candidate = structuredClone(inputs);
  candidate.catalog.groups[0].repositories[0].outcome =
    '[link](javascript:alert(1)) <script>alert("x")</script> `agents`';
  const { home } = renderSite(candidate);
  assert.ok(
    home.includes(
      "[link](javascript:alert(1)) &lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; `agents`",
    ),
  );
  assert.ok(!home.includes('href="javascript:'));
});

function elements(node, tagName) {
  return [
    ...(node.tagName === tagName ? [node] : []),
    ...(node.childNodes ?? []).flatMap((child) => elements(child, tagName)),
  ];
}

test("serves the terminal demo's theme images with the README alternative text and high priority", () => {
  const candidate = structuredClone(inputs);
  candidate.readme = `<img src=".github/assets/terminal/terminal-light.svg" alt="Session &quot;quoted&quot; &amp; steps">\n${candidate.readme}`;
  const document = parse(renderSite(candidate).home);
  const demo = elements(document, "img").find((node) =>
    node.attrs.some(({ name, value }) => name === "src" && value.endsWith("terminal-light.svg")),
  );
  const attributes = Object.fromEntries(demo.attrs.map(({ name, value }) => [name, value]));
  assert.equal(attributes.src, "/assets/cli/github/assets/terminal/terminal-light.svg");
  assert.equal(attributes.alt, 'Session "quoted" & steps');
  assert.equal(attributes.fetchpriority, "high");
  const source = elements(demo.parentNode, "source")[0];
  assert.deepEqual(Object.fromEntries(source.attrs.map(({ name, value }) => [name, value])), {
    media: "(prefers-color-scheme: dark)",
    srcset: "/assets/cli/github/assets/terminal/terminal-dark.svg",
  });
});

test("reads terminal demo dimensions from the SVG roots", () => {
  const candidate = structuredClone(inputs);
  candidate.demoSvgs = {
    light: '<svg width="321" height="654"><rect width="12" height="34"/></svg>',
    dark: '<svg height="654" width="321"><rect width="56" height="78"/></svg>',
  };
  const document = parse(renderSite(candidate).home);
  const demo = elements(document, "img").find((node) =>
    node.attrs.some(({ name, value }) => name === "src" && value.endsWith("terminal-light.svg")),
  );
  assert.equal(demo.attrs.find(({ name }) => name === "width").value, "321");
  assert.equal(demo.attrs.find(({ name }) => name === "height").value, "654");
});

test("requires positive integer width and height on both terminal demo SVG roots", () => {
  for (const theme of ["light", "dark"]) {
    for (const name of ["width", "height"]) {
      for (const value of [null, "", "0", "-1", "12.5", "12px", "9007199254740992"]) {
        const candidate = structuredClone(inputs);
        const valid = '<svg width="321" height="654"/>';
        candidate.demoSvgs = { light: valid, dark: valid };
        candidate.demoSvgs[theme] = valid.replace(
          new RegExp(`${name}="[^"]*"`),
          value === null ? "" : `${name}="${value}"`,
        );
        assert.throws(
          () => renderSite(candidate),
          new RegExp(`Terminal demo ${theme} SVG root ${name} must be a positive integer`),
        );
      }
    }
  }
});

test("rejects mismatched terminal demo SVG widths or heights", () => {
  for (const dark of ['<svg width="322" height="654"/>', '<svg width="321" height="655"/>']) {
    const candidate = structuredClone(inputs);
    candidate.demoSvgs = { light: '<svg width="321" height="654"/>', dark };
    assert.throws(
      () => renderSite(candidate),
      /Terminal demo light and dark SVG dimensions must match/,
    );
  }
});

test("uses the brand for the home document title and the catalog heading for social titles", () => {
  const { home, documentation } = renderSite(inputs);
  const document = parse(home);
  assert.equal(elements(document, "title")[0].childNodes[0].value, site.name);
  assert.equal(elements(document, "h1")[0].childNodes[0].value, inputs.catalog.promise);
  for (const key of ["og:title", "twitter:title"]) {
    const meta = elements(document, "meta").find((node) =>
      node.attrs.some(({ name, value }) => ["name", "property"].includes(name) && value === key),
    );
    assert.equal(meta.attrs.find(({ name }) => name === "content").value, inputs.catalog.promise);
  }
  assert.ok(documentation.includes(`<title>CLI Reference · ${site.name}</title>`));
});

test("serves vendored images and escapes catalog values in both pages", () => {
  const candidate = structuredClone(inputs);
  const path = 'profile/assets/icon.png" data-injected="yes&<';
  candidate.catalog.mark = `${RAW}/${STANDARD}/HEAD/${encodeURIComponent(path)}`;
  candidate.manifest.files.push({
    repository: STANDARD,
    revision: "a".repeat(40),
    path,
    file: `sources/standard/${path}`,
  });
  candidate.catalog.organization.name = 'Mark "quoted" & <value>';
  candidate.catalog.navigation.contributing.url = 'https://example.com/?q="quoted"&next=<value>';
  for (const html of Object.values(renderSite(candidate))) {
    const document = parse(html);
    const icon = elements(document, "link").find((node) =>
      node.attrs.some(({ name, value }) => name === "rel" && value === "icon"),
    );
    const mark = elements(document, "img")[0];
    assert.equal(icon.attrs.find(({ name }) => name === "href").value, `/assets/standard/${path}`);
    assert.equal(mark.attrs.find(({ name }) => name === "src").value, `/assets/standard/${path}`);
    assert.equal(
      mark.attrs.find(({ name }) => name === "alt").value,
      'Mark "quoted" & <value> mark',
    );
    assert.ok(!icon.attrs.some(({ name }) => name === "data-injected"));
    assert.ok(!mark.attrs.some(({ name }) => name === "data-injected"));
    assert.ok(
      elements(document, "a").some((node) =>
        node.attrs.some(
          ({ name, value }) =>
            name === "href" && value === candidate.catalog.navigation.contributing.url,
        ),
      ),
    );
  }
});

test("lists repositories with their vendored icons and a light/dark picture when declared", () => {
  const candidate = structuredClone(inputs);
  const owner = candidate.catalog.organization.login;
  const repositories = candidate.catalog.groups.flatMap((group) => group.repositories);
  const icons = repositories.slice(0, 2).map(({ name }, index) => {
    const path = `.github/assets/logo/test-logo.${index ? "svg" : "png"}`;
    candidate.manifest.files.push({
      repository: `${owner}/${name}`,
      revision: "a".repeat(40),
      path,
      file: `sources/test-${name}/${path}`,
    });
    repositories[index].icon = `${RAW}/${owner}/${name}/HEAD/${path}`;
    return `/assets/test-${name}/github/assets/logo/test-logo.${index ? "svg" : "png"}`;
  });
  assert.equal(icons.length, 2);
  const { home } = renderSite(candidate);
  for (const source of icons)
    assert.ok(home.includes(`<img src="${source}" width="32" height="32" alt="">`), source);
  repositories[0].icon = {
    light: `${RAW}/${owner}/${repositories[0].name}/HEAD/.github/assets/logo/test-logo.png`,
    dark: `${RAW}/${STANDARD}/HEAD/profile/assets/icon.png`,
  };
  assert.ok(
    renderSite(candidate).home.includes(
      `<picture><source media="(prefers-color-scheme: dark)" srcset="/assets/standard/profile/assets/icon.png"><img src="${icons[0]}"`,
    ),
  );
});

test("links the website's own documentation in the header, not the footer", () => {
  const { home } = renderSite(inputs);
  const footer = home.slice(home.indexOf("<footer"));
  assert.ok(!footer.includes(inputs.catalog.navigation.documentation.url));
  for (const role of ["contributing", "security", "support"])
    assert.ok(footer.includes(`>${inputs.catalog.navigation[role].label}</a>`), role);
  assert.ok(footer.includes(`>${inputs.catalog.maintainer.label}</a>`));
});

test("serves vendored files at paths without hidden segments", () => {
  assert.equal(
    servedAsset("sources/cli/.github/assets/logo/logo.png"),
    "/assets/cli/github/assets/logo/logo.png",
  );
  const { home, documentation } = renderSite(inputs);
  for (const html of [home, documentation])
    for (const [, path] of html.matchAll(/(?:src|srcset|href|content)="(\/[^"]*)"/g))
      assert.ok(!path.split("/").some((segment) => segment.startsWith(".")), path);
});

test(
  "renders the macOS App and CLI instructions together under Install",
  { skip: !site.sources.app },
  () => {
    const candidate = structuredClone(inputs);
    candidate.appReadme =
      "## Install\n[Signed download](Documentation/Release.md)\n### Requirements\nmacOS 15 or later";
    const document = parse(renderSite(candidate).home);
    const install = elements(document, "section").find((node) =>
      node.attrs.some(({ name, value }) => name === "aria-labelledby" && value === "install"),
    );
    assert.deepEqual(
      elements(install, "h3").map((heading) => heading.childNodes[0].value),
      ["macOS App", "CLI"],
    );
    assert.equal(elements(install, "h4")[0].childNodes[0].value, "Requirements");
    const revision = candidate.manifest.files.find(
      ({ repository }) => repository === site.sources.app.repository,
    ).revision;
    assert.ok(
      elements(install, "a").some((link) =>
        link.attrs.some(
          ({ name, value }) =>
            name === "href" &&
            value ===
              `https://github.com/${site.sources.app.repository}/blob/${revision}/Documentation/Release.md`,
        ),
      ),
    );
  },
);
