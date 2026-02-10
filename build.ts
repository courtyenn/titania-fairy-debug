import { copyFileSync, cpSync, mkdirSync } from "fs";

const outdir = "./dist";

mkdirSync(outdir, { recursive: true });

const entrypoints = [
  { entrypoints: ["./src/background/index.ts"], naming: "background.js" },
  { entrypoints: ["./src/content/index.ts"], naming: "content.js" },
  { entrypoints: ["./src/popup/index.ts"], naming: "popup.js" },
  { entrypoints: ["./src/devtools/devtools-page.ts"], naming: "devtools-page.js" },
  { entrypoints: ["./src/devtools/panel/panel.ts"], naming: "panel.js" },
];

const builds = entrypoints.map(({ entrypoints: ep, naming }) =>
  Bun.build({
    entrypoints: ep,
    outdir,
    naming,
    format: "esm",
    target: "browser",
    minify: false,
  })
);

const results = await Promise.all(builds);

for (const result of results) {
  if (!result.success) {
    console.error("Build failed:");
    for (const log of result.logs) {
      console.error(log);
    }
    process.exit(1);
  }
}

// Copy static files
cpSync("./static/icons", `${outdir}/icons`, { recursive: true });
copyFileSync("./static/manifest.json", `${outdir}/manifest.json`);
copyFileSync("./src/popup/popup.html", `${outdir}/popup.html`);
copyFileSync("./src/popup/popup.css", `${outdir}/popup.css`);
copyFileSync("./src/devtools/devtools.html", `${outdir}/devtools.html`);
copyFileSync("./src/devtools/panel/panel.html", `${outdir}/panel.html`);
copyFileSync("./src/devtools/panel/panel.css", `${outdir}/panel.css`);

console.log("Build complete → dist/");
