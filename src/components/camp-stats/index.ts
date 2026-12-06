import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.cp-cs { position: relative; display: grid; gap: 26px; }
@container (min-width: 760px) { .cp-cs { grid-template-columns: repeat(var(--n), 1fr); } .cp-cs::before { content: ""; position: absolute; top: 15px; inset-inline: 6%; border-top: 3px dashed var(--accent-2); } }
.cp-cs-item { position: relative; display: grid; justify-items: center; gap: 6px; text-align: center; }
.cp-cs-item i { width: 32px; height: 32px; background: var(--accent); clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.cp-cs-item b { font-family: var(--display); font-weight: 400; font-size: clamp(3rem, 6vw, 4.4rem); line-height: .95; }
.cp-cs-item span { color: var(--ink-soft); font-size: .9rem; }`;

export default class CampStats extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".cp-cs-item b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-camp-stats", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="cp-cs" style=${`--n:${items.length}`}>${items.map((row, at) => html`<div class="cp-cs-item cp-rev" style=${`--i:${at}`}><i aria-hidden="true"></i><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
