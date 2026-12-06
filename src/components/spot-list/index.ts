import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cp-sl { display: grid; gap: 16px; }
@container (min-width: 760px) { .cp-sl { grid-template-columns: repeat(2, 1fr); } }
@container (min-width: 1080px) { .cp-sl { grid-template-columns: repeat(3, 1fr); } }
.cp-sl-item { position: relative; display: grid; align-content: end; min-height: 340px; padding: 20px; overflow: hidden; color: #fff; background: #1d2416; }
.cp-sl-item figure { position: absolute; inset: 0; }
.cp-sl-item img, .cp-sl-item .cp-ph { width: 100%; height: 100%; object-fit: cover; transition: transform .6s; }
.cp-sl-item:hover img { transform: scale(1.05); }
.cp-sl-item::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 35%, rgba(10,12,8,.85)); }
.cp-sl-body { position: relative; z-index: 1; display: grid; gap: 6px; }
.cp-sl-pin { display: inline-flex; align-items: center; gap: 8px; font-size: .8rem; color: #f0a35e; font-weight: 700; }
.cp-sl-pin::before { content: ""; width: 12px; height: 12px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: currentColor; }
.cp-sl-body h3 { font-family: var(--display); font-weight: 400; font-size: 2.4rem; line-height: 1; }
.cp-sl-meta { display: flex; flex-wrap: wrap; gap: 8px; }
.cp-sl-meta span { padding: 3px 10px; border: 1px solid rgba(255,255,255,.35); font-size: .75rem; }`;

export default class SpotList extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-spot-list", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), region: localizedString(row.region), distance: localizedString(row.distance), season: localizedString(row.season), image: row.image }))
      .filter((row) => row.name);
    return html`<section id="spots" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="cp-sl">${items.map((row, i) => html`<article class="cp-sl-item cp-rev" style=${`--i:${i % 3}`}>
          <figure>${img(row.image, row.name)}</figure>
          <div class="cp-sl-body">
            ${row.region ? html`<span class="cp-sl-pin">${row.region}</span>` : nothing}
            <h3>${row.name}</h3>
            <div class="cp-sl-meta">${row.distance ? html`<span>${row.distance}</span>` : nothing}${row.season ? html`<span>${row.season}</span>` : nothing}</div>
          </div>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
