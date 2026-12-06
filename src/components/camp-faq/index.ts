import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cp-cq { max-width: 860px; margin-inline: auto; display: grid; position: relative; padding-inline-start: 44px; }
.cp-cq::before { content: ""; position: absolute; inset-inline-start: 15px; top: 10px; bottom: 10px; border-inline-start: 3px dotted var(--accent-2); }
.cp-cq details { position: relative; padding: 6px 0 16px; }
.cp-cq details::before { content: attr(data-n); position: absolute; inset-inline-start: -44px; top: 10px; display: grid; place-items: center; width: 32px; height: 32px; background: var(--page); border: 3px solid var(--ink); font-weight: 800; font-size: .8rem; }
.cp-cq details[open]::before { background: var(--accent); border-color: var(--accent); color: #fff; }
.cp-cq summary { list-style: none; padding: 10px 0; cursor: pointer; font-weight: 700; font-size: 1.06rem; }
.cp-cq summary::-webkit-details-marker { display: none; }
.cp-cq p { padding: 12px 16px; background: var(--card); border: 1px solid var(--line); color: var(--ink-soft); }`;

export default class CampFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-camp-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="cp-cq">${items.map((row, at) => html`<details class="cp-rev" data-n=${localDigits(at + 1)} style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
