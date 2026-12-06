import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cp-cl { max-width: 900px; margin-inline: auto; display: grid; }
.cp-cl-item { display: grid; grid-template-columns: 120px 1fr; gap: 20px; padding: 22px 0; border-top: 2px solid var(--ink); }
.cp-cl-item:last-child { border-bottom: 2px solid var(--ink); }
.cp-cl-when { display: grid; align-content: start; gap: 4px; }
.cp-cl-when b { font-family: var(--display); font-weight: 400; font-size: 2.6rem; line-height: .9; color: var(--accent); }
.cp-cl-when small { color: var(--muted); font-size: .78rem; }
.cp-cl-body p { font-size: 1.02rem; }
.cp-cl-who { display: flex; flex-wrap: wrap; gap: 6px 16px; margin-top: 10px; font-size: .84rem; color: var(--ink-soft); }
.cp-cl-who span::before { content: "▲"; margin-inline-end: 6px; font-size: .6rem; color: var(--accent-2); }
@container (max-width: 560px) { .cp-cl-item { grid-template-columns: 1fr; gap: 8px; } }`;

export default class CamperLog extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-camper-log", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), place: localizedString(row.place), nights: localizedString(row.nights), date: localizedString(row.date), text: localizedString(row.text) }))
      .filter((row) => row.text);
    return html`<section id="log" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="cp-cl">${items.map((row, i) => html`<article class="cp-cl-item cp-rev" style=${`--i:${i % 4}`}>
          <div class="cp-cl-when"><b>${row.nights}</b><small>${row.date}</small></div>
          <div class="cp-cl-body"><p>${row.text}</p><div class="cp-cl-who"><b>${row.name}</b>${row.place ? html`<span>${row.place}</span>` : nothing}</div></div>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
