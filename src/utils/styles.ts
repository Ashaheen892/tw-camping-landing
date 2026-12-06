/** Editor hints ("add items in the settings") show in the Salla editor and local preview, never on the live page. */
function markEditing(): void {
  const root = document.documentElement;
  const read = () => {
    let on = true;
    try {
      const salla = (window as any).Salla;
      on = window.self !== window.top || salla?.config?.get?.("page.is_landing_page") !== true;
    } catch {
      on = true;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  };
  if (root.dataset.lpEditing) return;
  read();
  try { (window as any).Salla?.onReady?.(read); } catch { /* Salla is not on the page */ }
}

export function injectStyles(id: string, css: string): void {
  markEditing();
  let style = document.getElementById(id) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

const KIT_FONT = "https://fonts.googleapis.com/css2?family=Jomhuria&family=Mada:wght@400;500;600;700;800&display=swap";

/** When on, sections use the collection typeface. When off, they inherit the Salla store font. */
export function setKitFont(on: boolean): void {
  document.documentElement.classList.toggle("cp-kit-font", on);
  const current = document.getElementById("cp-fonts");
  if (!on) {
    current?.remove();
    return;
  }
  if (current) return;
  const link = document.createElement("link");
  link.id = "cp-fonts";
  link.rel = "stylesheet";
  link.href = KIT_FONT;
  document.head.appendChild(link);
}

export function injectFonts(): void {
  if (!document.documentElement.classList.contains("cp-kit-font")) return;
  setKitFont(true);
}

export function sectionStyle(cfg: Record<string, any>): string {
  return cfg.bg_color ? `--cp-section-bg:${cfg.bg_color}` : "";
}

export function watchReveal(host: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    host.querySelectorAll(".cp-rev").forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const scan = () => host.querySelectorAll(".cp-rev:not(.in)").forEach((el) => io.observe(el));
  const mo = new MutationObserver(scan);
  mo.observe(host, { childList: true, subtree: true });
  scan();
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

const LIGHT = `--ink:#1d2416; --ink-soft:#3d4632; --muted:#7a7c68; --line:#ddd5c2; --page:#f1ece1; --card:#faf7f0; --soft:#e6dfcd; --soft-2:#d8cfb8; --accent:#d9772b; --accent-2:#4b5d3a;`;
const DARK = `--ink:#ece6d6; --ink-soft:#cfc8b4; --muted:#9b9a86; --line:rgba(236,230,214,.14); --page:#15180f; --card:#1e2317; --soft:#272d1e; --soft-2:#313828; --accent:#ec8c3f; --accent-2:#8fa877;`;

export const baseCss = `
html[data-lp-editing="0"] .cp-empty, html[data-lp-editing="0"] .cp-hint { display: none !important; }
.cp-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.cp-host) { background: #f1ece1; }
html.cp-mode-light { ${LIGHT} }
html.cp-mode-dark { ${DARK} }
html.cp-mode-dark body:has(.cp-host) { background: #15180f; }
.component-card:has(> .cp-host:not(:empty)) { min-height: 0; }
.cp-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--cp-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.cp-kit-font .cp-root { --display:'Jomhuria', serif; --sans:'Mada', system-ui, sans-serif; font-family: var(--sans); }
.cp-root.cp-light { ${LIGHT} }
.cp-root.cp-dark, html.cp-mode-dark .cp-root.cp-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.cp-mode-light) body:has(.cp-host) { background: #15180f; }
  html:not(.cp-mode-light) .cp-root.cp-auto { ${DARK} }
}
.cp-root *, .cp-root *::before, .cp-root *::after { box-sizing: border-box; }
.cp-root img { max-width: 100%; display: block; }
.cp-root :where(a) { color: inherit; text-decoration: none; }
.cp-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.cp-root :where(ul, ol) { padding: 0; list-style: none; }
.cp-root :where(button, a, input, select, textarea) { font: inherit; }
.cp-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.cp-sec { padding-block: clamp(56px, 8vw, 112px); }
.cp-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.cp-head.is-start { margin-inline: 0; text-align: start; }
.cp-lead { color: var(--muted); margin-top: 10px; }
.cp-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.cp-root a.cp-btn, .cp-root button.cp-btn { color: var(--color-primary-reverse, #fff); }
.cp-root a.cp-btn.ghost, .cp-root button.cp-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.cp-root a.cp-btn.ghost:hover, .cp-root button.cp-btn.ghost:hover { border-color: var(--ink); }
.cp-root a.cp-btn.light, .cp-root button.cp-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.cp-btn:focus-visible, .cp-root a:focus-visible, .cp-root button:focus-visible, .cp-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.cp-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.cp-rev.in { opacity: 1; transform: none; }
.cp-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.cp-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.cp-hint { font-size: .72rem; color: var(--muted); }
.cp-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 8px; color: var(--accent); font-size: .82rem; font-weight: 800; letter-spacing: .08em; }
.cp-kicker::before { content: ""; width: 12px; height: 10px; background: currentColor; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.cp-h2 { font-family: var(--display); font-weight: 400; font-size: clamp(3rem, 7vw, 4.8rem); line-height: .95; }
.cp-btn { border-radius: 0; padding-inline: 28px; font-weight: 800; box-shadow: 4px 4px 0 var(--ink); }
.cp-btn:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--ink); }
.cp-card { background: var(--card); }
@media (prefers-reduced-motion: reduce) {
  .cp-rev { opacity: 1; transform: none; transition: none; }
  .cp-root *, .cp-root *::before, .cp-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
