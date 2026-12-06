import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cp-pb-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 14px; }
.cp-pb-item { position: relative; display: grid; grid-template-rows: auto 1fr; padding: 0; border: 2px solid var(--line); background: var(--card); color: var(--ink); text-align: start; cursor: pointer; transition: border-color .3s, transform .3s; }
.cp-pb-item figure { aspect-ratio: 4 / 3; overflow: hidden; background: var(--soft); }
.cp-pb-item img { width: 100%; height: 100%; object-fit: cover; }
.cp-pb-item div { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 12px 14px; }
.cp-pb-item i { position: absolute; top: 10px; inset-inline-end: 10px; display: grid; place-items: center; width: 32px; height: 32px; background: var(--card); border: 2px solid var(--ink); font-style: normal; font-weight: 800; }
.cp-pb-item.is-on { border-color: var(--accent); transform: translateY(-4px); }
.cp-pb-item.is-on i { background: var(--accent); border-color: var(--accent); color: #fff; }
.cp-pb-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin-top: 22px; padding: 16px 22px; background: var(--ink); color: var(--page); }
.cp-pb-steps { display: flex; gap: 6px; }
.cp-pb-steps span { padding: 4px 10px; border: 1px solid rgba(255,255,255,.3); font-size: .78rem; }
.cp-pb-steps span.is-on { background: var(--accent); border-color: var(--accent); }
.cp-pb-sum { display: grid; line-height: 1.3; }
.cp-pb-sum strong { font-size: 1.4rem; }
.cp-pb-sum s { opacity: .6; font-size: .85rem; }`;

export default class PackBuilder extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private picked: number[] = [0, 1];

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-pack-builder", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const tiers = rows<Record<string, any>>(cfg, "tiers").map((row) => ({ count: numOf(row.count), off: numOf(row.percent) })).filter((row) => row.count > 0).sort((a, b) => a.count - b.count);
    const picked = this.picked.filter((i) => i < items.length);
    const sum = picked.reduce((total, i) => total + items[i].price, 0);
    const tier = [...tiers].reverse().find((row) => picked.length >= row.count);
    const off = tier ? tier.off : 0;
    const total = Math.round(sum * (1 - off / 100));
    const flip = (i: number) => { this.picked = picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i]; };
    return html`<section id="pack" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="cp-pb-grid">${items.map((row, i) => html`<button type="button" class=${`cp-pb-item cp-rev ${picked.includes(i) ? "is-on" : ""}`} style=${`--i:${i % 4}`} aria-pressed=${picked.includes(i) ? "true" : "false"} @click=${() => flip(i)}>
          <figure>${img(row.image, row.name)}</figure><div><b>${row.name}</b><span>${priceText(row.price)}</span></div><i aria-hidden="true">${picked.includes(i) ? "✓" : "+"}</i>
        </button>`)}</div>` : emptyCopy()}
        <div class="cp-pb-bar" aria-live="polite">
          ${tiers.length ? html`<div class="cp-pb-steps">${tiers.map((row) => html`<span class=${picked.length >= row.count ? "is-on" : ""}>${t({ ar: `${localDigits(row.count)} قطع −${localDigits(row.off)}٪`, en: `${row.count} items −${row.off}%` })}</span>`)}</div>` : nothing}
          <div class="cp-pb-sum"><strong>${priceText(total)}</strong>${off ? html`<s>${priceText(sum)}</s>` : nothing}</div>
          ${renderCta(cfg.button, String(cfg.url || ""), "light")}
        </div>
      </div>
    </section>`;
  }
}
