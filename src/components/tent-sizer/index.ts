import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cp-ts { display: grid; gap: 22px; align-items: stretch; }
@container (min-width: 900px) { .cp-ts { grid-template-columns: 1fr 1fr; } }
.cp-ts-ctrl { display: grid; gap: 20px; align-content: start; padding: clamp(22px, 4vw, 36px); background: var(--ink); color: var(--page); }
.cp-ts-ctrl output { font-family: var(--display); font-size: 4.4rem; line-height: .9; color: var(--accent); }
.cp-ts-ctrl input[type=range] { width: 100%; accent-color: var(--accent); height: 28px; }
.cp-ts-ctrl label.cp-ts-sw { display: flex; align-items: center; gap: 12px; cursor: pointer; }
.cp-ts-ctrl label.cp-ts-sw input { width: 22px; height: 22px; accent-color: var(--accent); }
.cp-ts-floor { display: grid; grid-template-columns: repeat(var(--cols), 1fr); gap: 6px; padding: 18px; background: repeating-linear-gradient(45deg, transparent 0 10px, rgba(255,255,255,.05) 10px 20px); border: 2px dashed rgba(255,255,255,.35); clip-path: polygon(8% 0, 92% 0, 100% 100%, 0 100%); }
.cp-ts-floor i { height: 54px; border-radius: 22px 22px 6px 6px; background: var(--accent-2); }
.cp-ts-floor i.is-gear { background: rgba(255,255,255,.25); border-radius: 4px; }
.cp-ts-pick { display: grid; grid-template-rows: auto 1fr; overflow: hidden; background: var(--card); border: 1px solid var(--line); }
.cp-ts-pick figure { aspect-ratio: 16 / 10; overflow: hidden; background: var(--soft); }
.cp-ts-pick img { width: 100%; height: 100%; object-fit: cover; }
.cp-ts-info { display: grid; gap: 10px; align-content: start; padding: 22px; }
.cp-ts-info h3 { font-family: var(--display); font-weight: 400; font-size: 2.6rem; line-height: 1; }
.cp-ts-info dl { display: flex; flex-wrap: wrap; gap: 20px; margin: 0; }
.cp-ts-info dt { font-size: .76rem; color: var(--muted); }
.cp-ts-info dd { margin: 0; font-weight: 700; }
.cp-ts-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-top: 6px; }
.cp-ts-buy strong { font-size: 1.4rem; }`;

export default class TentSizer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private people = 0;
  @state() private roomy = false;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-tent-sizer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const tents = rows<Record<string, any>>(cfg, "tents")
      .map((row) => ({ name: localizedString(row.name), sleeps: numOf(row.sleeps, 2), area: localizedString(row.area), weight: localizedString(row.weight), price: numOf(row.price), image: row.image }))
      .filter((row) => row.name).sort((a, b) => a.sleeps - b.sleeps);
    const max = Math.max(2, numOf(cfg.max_people, 8));
    const people = Math.min(max, Math.max(1, this.people || numOf(cfg.start, 3)));
    const need = people + (this.roomy ? 1 : 0);
    const tent = tents.find((row) => row.sleeps >= need) || tents[tents.length - 1];
    const cols = Math.min(4, Math.max(2, Math.ceil(Math.sqrt(need))));
    return html`<section id="sizer" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        <div class="cp-ts">
          <div class="cp-ts-ctrl cp-rev">
            <label><span>${t({ ar: "عدد الأشخاص", en: "People" })}</span><br /><output>${localDigits(people)}</output>
              <input type="range" min="1" max=${max} .value=${String(people)} @input=${(e: Event) => { this.people = Number((e.target as HTMLInputElement).value); }} /></label>
            <label class="cp-ts-sw"><input type="checkbox" .checked=${this.roomy} @change=${() => { this.roomy = !this.roomy; }} />${localizedString(cfg.roomy_label) || t({ ar: "مساحة إضافية للأغراض", en: "Extra room for gear" })}</label>
            <div class="cp-ts-floor" style=${`--cols:${cols}`} aria-hidden="true">${Array.from({ length: need }, (_, i) => html`<i class=${i >= people ? "is-gear" : ""}></i>`)}</div>
          </div>
          ${tent ? html`<article class="cp-ts-pick cp-rev" style="--i:1" aria-live="polite">
            <figure>${img(tent.image, tent.name)}</figure>
            <div class="cp-ts-info">
              <span class="cp-kicker">${t({ ar: "الخيمة المناسبة", en: "Your tent" })}</span>
              <h3>${tent.name}</h3>
              <dl>
                <div><dt>${t({ ar: "تتسع", en: "Sleeps" })}</dt><dd>${localDigits(tent.sleeps)}</dd></div>
                ${tent.area ? html`<div><dt>${t({ ar: "المساحة", en: "Floor" })}</dt><dd>${tent.area}</dd></div>` : nothing}
                ${tent.weight ? html`<div><dt>${t({ ar: "الوزن", en: "Weight" })}</dt><dd>${tent.weight}</dd></div>` : nothing}
              </dl>
              <div class="cp-ts-buy">${tent.price ? html`<strong>${priceText(tent.price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
            </div>
          </article>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
