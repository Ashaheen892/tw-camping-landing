import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cp-gc { display: grid; gap: 22px; }
@container (min-width: 900px) { .cp-gc { grid-template-columns: 300px 1fr; align-items: start; } }
.cp-gc-side { display: grid; gap: 18px; justify-items: center; padding: 26px; background: var(--card); border: 2px solid var(--ink); box-shadow: 6px 6px 0 var(--ink); }
.cp-gc-trips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.cp-gc-trips button { padding: 6px 14px; border: 2px solid var(--ink); background: none; color: var(--ink); font-weight: 700; cursor: pointer; }
.cp-gc-trips button.is-on { background: var(--ink); color: var(--page); }
.cp-gc-ring { position: relative; width: 170px; height: 170px; }
.cp-gc-ring svg { width: 100%; height: 100%; transform: rotate(-90deg); }
.cp-gc-ring circle { fill: none; stroke-width: 12; }
.cp-gc-ring .bg { stroke: var(--soft); }
.cp-gc-ring .fg { stroke: var(--accent); stroke-linecap: round; transition: stroke-dashoffset .5s; }
.cp-gc-ring span { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; line-height: 1; }
.cp-gc-ring b { font-family: var(--display); font-weight: 400; font-size: 3.4rem; }
.cp-gc-ring small { color: var(--muted); font-size: .8rem; }
.cp-gc-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 10px; }
.cp-gc-list label { display: flex; align-items: center; gap: 12px; padding: 14px 16px; background: var(--card); border: 1px solid var(--line); cursor: pointer; transition: background .3s; }
.cp-gc-list input { width: 22px; height: 22px; accent-color: var(--accent-2); flex: none; }
.cp-gc-list label.is-done { background: color-mix(in srgb, var(--accent-2) 12%, var(--card)); }
.cp-gc-list label.is-done span { text-decoration: line-through; color: var(--muted); }
.cp-gc-list em { margin-inline-start: auto; font-style: normal; font-size: .72rem; padding: 2px 8px; background: var(--soft); color: var(--accent); font-weight: 700; }`;

export default class GearChecklist extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private trip = 0;
  @state() private done: string[] = [];

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-gear-checklist", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const trips = rows<Record<string, any>>(cfg, "trips").map((row) => localizedString(row.name)).filter(Boolean);
    const ti = Math.min(this.trip, Math.max(0, trips.length - 1));
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), tag: localizedString(row.tag), trips: String(row.trips || "").split(/[,،\s]+/).map((v) => Number(v) - 1).filter((v) => v >= 0) }))
      .filter((row) => row.name && (!row.trips.length || row.trips.includes(ti)));
    const done = items.filter((row) => this.done.includes(row.name)).length;
    const left = items.length - done;
    const r = 70, c = 2 * Math.PI * r;
    const flip = (name: string) => { this.done = this.done.includes(name) ? this.done.filter((n) => n !== name) : [...this.done, name]; };
    return html`<section id="checklist" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        <div class="cp-gc">
          <aside class="cp-gc-side cp-rev">
            ${trips.length > 1 ? html`<div class="cp-gc-trips" role="group">${trips.map((name, i) => html`<button type="button" class=${i === ti ? "is-on" : ""} aria-pressed=${i === ti ? "true" : "false"} @click=${() => { this.trip = i; }}>${name}</button>`)}</div>` : nothing}
            <div class="cp-gc-ring" aria-live="polite">
              <svg viewBox="0 0 170 170" aria-hidden="true"><circle class="bg" cx="85" cy="85" r=${r}></circle><circle class="fg" cx="85" cy="85" r=${r} stroke-dasharray=${c} stroke-dashoffset=${c * (1 - (items.length ? done / items.length : 0))}></circle></svg>
              <span><b>${localDigits(left)}</b><small>${t({ ar: "قطعة ناقصة", en: "items missing" })}</small></span>
            </div>
            ${renderCta(cfg.button, String(cfg.url || ""))}
          </aside>
          ${items.length ? html`<div class="cp-gc-list cp-rev" style="--i:1">${items.map((row) => html`<label class=${this.done.includes(row.name) ? "is-done" : ""}><input type="checkbox" .checked=${this.done.includes(row.name)} @change=${() => flip(row.name)} /><span>${row.name}</span>${row.tag ? html`<em>${row.tag}</em>` : nothing}</label>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
