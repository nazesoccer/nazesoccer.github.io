import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const links = [
  ["/#map", "マップ", "/"],
  ["/people.html", "人物図鑑", "/people.html"],
  ["/dojo.html", "サッカー問題道場", "/dojo.html"],
];

function header(path) {
  const navigation = links.map(([href, label, current]) =>
    `    <a href="${href}"${path === current ? ' aria-current="page"' : ""}>${label}</a>`).join("\n");
  return `<header class="mast site-header">
  <a class="site-brand" href="/"><img src="/nazesoccer-mark.svg?v=1" alt="" width="30" height="30">なぜサッカー <small lang="en">nazesoccer</small></a>
  <nav class="site-nav" aria-label="サイト内リンク">
${navigation}
  </nav>
</header>`;
}

const publicAnalyticsPages = new Set(["/", "/dojo.html", "/people.html"]);
const cloudflareModule = '<script type="module" src="/assets/cloudflare-analytics.mjs?v=3"></script>';
const preferenceModule = '<script type="module" src="/assets/analytics-preferences.mjs?v=1"></script>';
const consentBanner = `<aside class="nz-consent" data-analytics-banner aria-labelledby="nz-consent-heading" hidden>
  <div class="nz-consent__copy">
    <strong id="nz-consent-heading">アクセス解析について</strong>
    <p>Google アナリティクスの利用を選べます。後から <a href="/privacy.html">プライバシーポリシー</a> で変更できます。</p>
  </div>
  <div class="nz-consent__actions">
    <button type="button" data-analytics-choice="deny">拒否する</button>
    <button type="button" data-analytics-choice="grant">許可する</button>
  </div>
  <p data-analytics-status role="status" hidden></p>
</aside>`;
const footer = `<footer class="nz-footer">
  <div class="nz-footer-brand"><img src="/nazesoccer-mark.svg?v=1" alt="" width="42" height="42"><div><strong>なぜサッカー</strong><small lang="en">NAZESOCCER</small></div><p class="nz-footer-tagline">名勝負の「なぜ？」をたどる。</p></div>
  <nav id="sister-site" aria-labelledby="nz-sister-title"><h2 id="nz-sister-title">姉妹サイト</h2>
    <div class="nz-footer-links">
      <a class="nz-footer-card" href="https://nazejinrui.github.io/"><span><strong>なぜ人類</strong><small>歴史と科学を、地図と絵本で。</small></span><span class="nz-footer-arrow" aria-hidden="true">↗</span></a>
      <a class="nz-footer-card" href="https://free.itzukan.com/materials/"><span><strong>IT図鑑</strong><small>ITのしくみを、図解と無料教材で。</small></span><span class="nz-footer-arrow" aria-hidden="true">↗</span></a>
    </div>
  </nav>
  <nav class="nz-footer-local" aria-label="サイト内メニュー">
${links.map(([href, label]) => `    <a href="${href}">${label}</a>`).join("\n")}
  </nav>
  <a class="nz-footer-settings-link" href="/privacy.html">プライバシーポリシー</a>
</footer>`;

function* pagesIn(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const file = join(directory, entry.name);
    if (entry.isDirectory()) yield* pagesIn(file);
    if (entry.isFile() && entry.name.endsWith(".html") && !/^google[a-f0-9]+\.html$/.test(entry.name)) yield file;
  }
}

const headerPattern = /<header class="mast site-header">[\s\S]*?<\/header>\s*/g;
const footerPattern = /<footer class="nz-footer">[\s\S]*?<\/footer>/g;
const styles = /[ \t]*<link rel="stylesheet" href="(?:\.\/|\/)?assets\/(?:header|footer|analytics-preferences)\.css\?v=[^"]+">\n?/g;
const bodyOpen = /<body\b[^>]*>\s*/i;
const checking = process.argv.includes("--check");
let count = 0;
for (const file of pagesIn(root)) {
  const path = "/" + relative(root, file).replaceAll("\\", "/").replace(/(^|\/)index\.html$/, "$1");
  const original = readFileSync(file, "utf8");
  let next = original.replaceAll("\r\n", "\n");
  if (!bodyOpen.test(next) || !next.includes("</head>") || !next.includes("</body>")) {
    throw new Error(`Missing document structure in ${path}`);
  }
  const withFooter = next.replace(footerPattern, (_, offset) =>
    offset === next.indexOf('<footer class="nz-footer">') ? footer : "");
  next = (withFooter === next && !next.includes(footer) ? next.replace("</body>", footer + "\n</body>") : withFooter)
    .replace(headerPattern, "")
    .replace(bodyOpen, opening => opening.trimEnd() + "\n" + header(path) + "\n")
    .replace(styles, "")
    .replace(/<script type="module" src="\/assets\/cloudflare-analytics\.mjs\?v=[^"]+"><\/script>\n?/g, "")
    .replace(/<aside class="nz-consent" data-analytics-banner[\s\S]*?<\/aside>\n?/g, "")
    .replace(/<script type="module" src="\/assets\/analytics-preferences\.mjs\?v=[^"]+"><\/script>\n?/g, "")
    .replace("</body>", (publicAnalyticsPages.has(path) ? consentBanner + "\n" + cloudflareModule + "\n" + preferenceModule + "\n"
      : path === "/privacy.html" ? preferenceModule + "\n" : "") + "</body>")
    .replace(/\s*<\/head>/, '\n<link rel="stylesheet" href="/assets/header.css?v=20261215">\n<link rel="stylesheet" href="/assets/footer.css?v=20261215-common">\n<link rel="stylesheet" href="/assets/analytics-preferences.css?v=1">\n</head>');
  if (original.includes("\r\n")) next = next.replaceAll("\n", "\r\n");
  if (next !== original) {
    if (checking) throw new Error(`Shared header or footer is missing, duplicated, or out of date in ${path}`);
    writeFileSync(file, next);
  }
  count++;
}
console.log(`${checking ? "Checked" : "Synced"} header and footer on ${count} public pages.`);
