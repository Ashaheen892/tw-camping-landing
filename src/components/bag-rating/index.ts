import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cp-br { display: grid; gap: 26px; align-items: center; }
@container (min-width: 900px) { .cp-br { grid-template-columns: auto 1fr; } }
.cp-br-thermo { display: grid; grid-template-columns: auto auto; align-items: center; gap: 18px; justify-content: center; }
.cp-br-tube { position: relative; width: 34px; height: 300px; border-radius: 999px; background: var(--soft); border: 3px solid var(--ink); overflow: hidden; }
.cp-br-tube i { position: absolute; inset: auto 0 0; height: var(--h); background: linear-gradient(0deg, #3d7bb0, var(--accent)); transition: height .4s; }
.cp-br-thermo input { writing-mode: vertical-lr; direction: rtl; height: 300px; width: 30px; accent-color: var(--accent); }
.cp-br-read { text-align: center; }
.cp-br-read b { display: block; font-family: var(--display); font-weight: 400; font-size: 5rem; line-height: .9; }
.cp-br-read small { color: var(--muted); }
.cp-br-list { display: grid; gap: 10px; }
.cp-br-item { display: grid; grid-template-columns: 90px 1fr auto; gap: 16px; align-items: center; padding: 10px; padding-inline-end: 20px; background: var(--card); border: 1px solid var(--line); opacity: .5; transition: opacity .3s, transform .3s; }
.cp-br-item.is-on { opacity: 1; border-color: var(--accent); transform: translateX(-6px); box-shadow: 6px 6px 0 var(--accent); }
html[dir="ltr"] .cp-br-item.is-on { transform: translateX(6px); }
.cp-br-item figure { aspect-ratio: 1; overflow: hidden; background: var(--soft); }
.cp-br-item img { width: 100%; height: 100%; object-fit: cover; }
.cp-br-item small { display: block; color: var(--accent-2); font-weight: 700; font-size: .8rem; }
.cp-br-foot { display: flex; justify-content: flex-end; margin-top: 8px; }`;

export default class BagRating extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private temp: number | null = null;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-bag-rating", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const bags = rows<Record<string, any>>(cfg, "bags")
      .map((row) => ({ name: localizedString(row.name), comfort: numOf(row.comfort), price: numOf(row.price), image: row.image }))
      .filter((row) => row.name).sort((a, b) => b.comfort - a.comfort);
    const lo = numOf(cfg.min, -10), hi = numOf(cfg.max, 35);
    const temp = Math.min(hi, Math.max(lo, this.temp ?? numOf(cfg.start, 10)));
    const pick = bags.find((row) => row.comfort <= temp) || bags[bags.length - 1];
    const deg = t({ ar: "°م", en: "°C" });
    return html`<section id="rating" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        <div class="cp-br">
          <div class="cp-br-thermo cp-rev">
            <div class="cp-br-tube" aria-hidden="true"><i style=${`--h:${Math.round(((temp - lo) / (hi - lo)) * 100)}%`}></i></div>
            <input type="range" min=${lo} max=${hi} .value=${String(temp)} aria-label=${t({ ar: "أقل حرارة متوقعة", en: "Lowest expected temperature" })} @input=${(e: Event) => { this.temp = Number((e.target as HTMLInputElement).value); }} />
            <p class="cp-br-read" style="grid-column: 1 / -1"><b>${localDigits(temp)}${deg}</b><small>${t({ ar: "أقل حرارة في الليل", en: "lowest night temperature" })}</small></p>
          </div>
          <div class="cp-rev" style="--i:1">
            ${bags.length ? html`<div class="cp-br-list" aria-live="polite">${bags.map((row) => html`<div class=${`cp-br-item ${row === pick ? "is-on" : ""}`}>
              <figure>${img(row.image, row.name)}</figure>
              <div><b>${row.name}</b><small>${t({ ar: `مريح حتى ${localDigits(row.comfort)}${deg}`, en: `Comfort to ${row.comfort}${deg}` })}</small></div>
              ${row.price ? html`<strong>${priceText(row.price)}</strong>` : nothing}
            </div>`)}</div>` : emptyCopy()}
            <div class="cp-br-foot">${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>
      </div>
    </section>`;
  }
}
