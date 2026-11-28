// DealCheck — render, search, filter, sort. Plain ES module, no framework.
import { CHECKED, DEALS, SOURCES, CATEGORIES, STORES, VERDICT_LABEL, money, compareGroups } from "./data.js";
import { EXTRA_CHECKED, EXTRA_DEALS, EXTRA_SOURCES, EXTRA_CATEGORIES, EXTRA_STORES } from "./data-extra.js";
import { V3_CHECKED, V3_DEALS, V3_SOURCES, V3_STORES } from "./data-v3.js";

// v2 merges the evening's 48 new deals into the v1 lists in place, so every
// render, filter and compare below sees all 86 deals without re-typing the
// v1 code: the imported arrays are the same objects compareGroups() reads.
DEALS.push(...EXTRA_DEALS);
Object.assign(SOURCES, EXTRA_SOURCES);
CATEGORIES.push(...EXTRA_CATEGORIES);
STORES.push(...EXTRA_STORES);

// v3 merges the Nov 28 morning's 143 new deals the same way, so every
// render, filter and compare sees all 229 deals.
DEALS.push(...V3_DEALS);
Object.assign(SOURCES, V3_SOURCES);
STORES.push(...V3_STORES);

const app = document.getElementById("app");

const state = {
  q: "",
  cat: "All",
  store: "All",
  minOff: 0,
  maxPrice: 0,
  verdict: "All",
  sort: "off",
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function verdictBadge(d) {
  return `<span class="verdict ${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>`;
}

function sourceLine(d) {
  const s = SOURCES[d.src];
  const when = d.checked || CHECKED;
  return `Checked ${esc(when)} · Source: <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a> (updated ${esc(s.updated)})`;
}

function cardHTML(d) {
  return `<article class="card">
    <h3><a href="#/deal/${d.id}">${esc(d.name)}</a></h3>
    <div class="meta"><span class="store">${esc(d.store)}</span><span>${esc(d.cat)}</span></div>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="off">−${d.off}%</span><span class="save">Save ${money(d.usual - d.sale)}</span></div>
    <div>${verdictBadge(d)}</div>
    <p class="why"><b>Verdict:</b> ${esc(d.why)}</p>
    <p class="checked">${sourceLine(d)}</p>
    <a class="cta" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} →</a>
  </article>`;
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.cat !== "All" && d.cat !== state.cat) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (d.off < state.minOff) return false;
    if (state.maxPrice > 0 && d.sale > state.maxPrice) return false;
    if (state.verdict !== "All" && d.verdict !== state.verdict) return false;
    if (q && !(d.name + " " + d.store + " " + d.cat).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === "off") list.sort((a, b) => b.off - a.off);
  if (state.sort === "save") list.sort((a, b) => (b.usual - b.sale) - (a.usual - a.sale));
  if (state.sort === "price") list.sort((a, b) => a.sale - b.sale);
  if (state.sort === "verdict") {
    const rank = { "new-low": 0, strong: 1, routine: 2, inflated: 3 };
    list.sort((a, b) => rank[a.verdict] - rank[b.verdict] || b.off - a.off);
  }
  return list;
}

function compareStripHTML() {
  const groups = compareGroups()
    .map((g) => {
      const sorted = [...g].sort((a, b) => a.sale - b.sale);
      const best = sorted[0];
      const other = sorted[sorted.length - 1];
      return { name: g[0].name, best, other, save: other.sale - best.sale };
    })
    .filter((g) => g.save > 0)
    .sort((a, b) => b.save - a.save)
    .slice(0, 5);
  if (!groups.length) return "";
  return `<section class="strip"><h2>Same product, cheaper somewhere else</h2><p>We track ${compareGroups().length} products at two or more stores. The five biggest cross-store gaps:</p><ul>${groups.map((g) => `<li><a href="#/deal/${g.best.id}">${esc(g.name)}</a> — <b>${esc(g.best.store)} ${money(g.best.sale)}</b> beats ${esc(g.other.store)} ${money(g.other.sale)} by <b>${money(g.save)}</b></li>`).join("")}</ul><p><a href="#/compare">See every same-product comparison →</a></p></section>`;
}

function homeHTML() {
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  const strong = DEALS.filter((d) => d.verdict === "strong").length;
  const routine = DEALS.filter((d) => d.verdict === "routine").length;
  const inflated = DEALS.filter((d) => d.verdict === "inflated").length;
  const groups = compareGroups().length;
  return `
  <section class="stats">
    <div class="stat"><b>${DEALS.length}</b><span>verified deals</span></div>
    <div class="stat"><b>${STORES.length - 1}</b><span>stores</span></div>
    <div class="stat"><b>${newLows}</b><span>new lows</span></div>
    <div class="stat"><b>${strong}</b><span>strong deals</span></div>
    <div class="stat"><b>${groups}</b><span>products at 2+ stores</span></div>
  </section>
  ${compareStripHTML()}
  <p class="verdict-note"><b>How to read a verdict:</b> <b>NEW LOW</b> — the lowest price tracked. <b>STRONG DEAL</b> — a real cut worth buying. <b>ROUTINE</b> — a small cut, or a price that was lower before. <b>INFLATED LIST</b> — the “was” price is puffed up, so the % off overstates the saving. ${routine} deals on this page are routine and ${inflated} ${inflated === 1 ? "is" : "are"} inflated — we show the bad ones too.</p>
  <div class="controls">
    <input type="search" id="q" placeholder="Search deals — try “AirPods”, “vacuum”, “TV”…" value="${esc(state.q)}" aria-label="Search deals">
    <select id="store" aria-label="Filter by store">
      ${STORES.map((s) => `<option ${s === state.store ? "selected" : ""}>${s}</option>`).join("")}
    </select>
    <select id="minOff" aria-label="Minimum discount">
      <option value="0" ${state.minOff === 0 ? "selected" : ""}>Any discount</option>
      <option value="20" ${state.minOff === 20 ? "selected" : ""}>20% off or more</option>
      <option value="40" ${state.minOff === 40 ? "selected" : ""}>40% off or more</option>
      <option value="50" ${state.minOff === 50 ? "selected" : ""}>50% off or more</option>
    </select>
    <select id="maxPrice" aria-label="Maximum price">
      <option value="0" ${state.maxPrice === 0 ? "selected" : ""}>Any price</option>
      <option value="50" ${state.maxPrice === 50 ? "selected" : ""}>Under $50</option>
      <option value="100" ${state.maxPrice === 100 ? "selected" : ""}>Under $100</option>
      <option value="200" ${state.maxPrice === 200 ? "selected" : ""}>Under $200</option>
    </select>
    <select id="verdict" aria-label="Filter by verdict">
      <option value="All">Any verdict</option>
      <option value="new-low" ${state.verdict === "new-low" ? "selected" : ""}>New lows only</option>
      <option value="strong" ${state.verdict === "strong" ? "selected" : ""}>Strong deals only</option>
      <option value="routine" ${state.verdict === "routine" ? "selected" : ""}>Routine only</option>
      <option value="inflated" ${state.verdict === "inflated" ? "selected" : ""}>Inflated lists only</option>
    </select>
    <select id="sort" aria-label="Sort deals">
      <option value="off" ${state.sort === "off" ? "selected" : ""}>Biggest % off first</option>
      <option value="save" ${state.sort === "save" ? "selected" : ""}>Most dollars saved first</option>
      <option value="price" ${state.sort === "price" ? "selected" : ""}>Lowest price first</option>
      <option value="verdict" ${state.sort === "verdict" ? "selected" : ""}>Best verdict first</option>
    </select>
  </div>
  <div class="chips" role="group" aria-label="Filter by category">
    ${CATEGORIES.map((c) => `<button class="chip" data-cat="${c}" aria-pressed="${state.cat === c}">${c}</button>`).join("")}
  </div>
  <p class="count" id="count"></p>
  <div class="grid" id="grid"></div>`;
}

function renderHome() {
  app.innerHTML = homeHTML();
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  const draw = () => {
    const list = filtered();
    count.textContent = `Showing ${list.length} of ${DEALS.length} deals — ${DEALS.length - EXTRA_DEALS.length - V3_DEALS.length} checked ${CHECKED}, ${EXTRA_DEALS.length} more checked ${EXTRA_CHECKED}, ${V3_DEALS.length} more checked ${V3_CHECKED}.`;
    grid.innerHTML = list.length
      ? list.map(cardHTML).join("")
      : `<p class="empty">No deals match. Try clearing the search or a filter.</p>`;
  };
  document.getElementById("q").addEventListener("input", (e) => { state.q = e.target.value; draw(); });
  document.getElementById("store").addEventListener("change", (e) => { state.store = e.target.value; draw(); });
  document.getElementById("minOff").addEventListener("change", (e) => { state.minOff = Number(e.target.value); draw(); });
  document.getElementById("maxPrice").addEventListener("change", (e) => { state.maxPrice = Number(e.target.value); draw(); });
  document.getElementById("verdict").addEventListener("change", (e) => { state.verdict = e.target.value; draw(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; draw(); });
  app.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => {
    state.cat = b.dataset.cat;
    app.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    draw();
  }));
  draw();
}

function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) { app.innerHTML = `<p class="empty">No such deal. <a href="#/">Back to all deals</a></p>`; return; }
  const s = SOURCES[d.src];
  const siblings = DEALS.filter((x) => x.name === d.name && x.id !== d.id);
  app.innerHTML = `<article class="detail">
    <a class="back" href="#/">← All deals</a>
    <h2>${esc(d.name)}</h2>
    <div class="meta"><span class="store">${esc(d.store)}</span><span>${esc(d.cat)}</span></div>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="off">−${d.off}%</span><span class="save">Save ${money(d.usual - d.sale)}</span></div>
    <p>${verdictBadge(d)}</p>
    <dl class="kv">
      <dt>Verdict</dt><dd><b>${VERDICT_LABEL[d.verdict]}</b> — ${esc(d.why)}</dd>
      <dt>You save</dt><dd>${money(d.usual - d.sale)} off the usual ${money(d.usual)}</dd>
      <dt>Checked</dt><dd>${esc(d.checked || CHECKED)}</dd>
      <dt>Price read in</dt><dd><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} — ${esc(s.article)}</a> (updated ${esc(s.updated)})</dd>
      ${siblings.length ? `<dt>Same product</dt><dd>${siblings.map((x) => `${esc(x.store)}: <b>${money(x.sale)}</b> (${x.off}% off)`).join(" · ")}</dd>` : ""}
    </dl>
    <a class="cta" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} →</a>
  </article>`;
}

function renderCompare() {
  const groups = compareGroups();
  app.innerHTML = `
    <h2>Same product, two prices</h2>
    <p>When the same product is on sale at more than one store, the cheaper store wins. ${groups.length} products on this page are tracked at two or more stores.</p>
    ${groups.map((g) => {
      const best = Math.min(...g.map((x) => x.sale));
      return `<section class="compare-row"><h3>${esc(g[0].name)}</h3>
        <div class="compare-cols">${g.map((d) => `<div class="compare-col ${d.sale === best ? "best" : ""}">
          <div class="meta"><span class="store">${esc(d.store)}</span>${d.sale === best ? " · cheapest" : ""}</div>
          <div class="prices"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="off">−${d.off}%</span><span class="save">Save ${money(d.usual - d.sale)}</span></div>
          <div>${verdictBadge(d)}</div>
          <p class="why">${esc(d.why)}</p>
          <p class="checked">${sourceLine(d)}</p>
          <a class="cta" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} →</a>
        </div>`).join("")}</div></section>`;
    }).join("")}`;
}

function renderMethod() {
  const routine = DEALS.filter((d) => d.verdict === "routine").length;
  const inflated = DEALS.filter((d) => d.verdict === "inflated").length;
  app.innerHTML = `<article class="method">
    <h2>How we check a deal</h2>
    <ol>
      <li><b>Find it in a deals source that names the store.</b> Every deal here was read on Nov 27–28, 2026 from a named roundup — 9to5Mac, CNN Underscored, ComicBook.com, Mashable, Yahoo Shopping, DealNews, Niche Tech Work, BuzzFeed Shopping, a Kohl's guide, Clark Deals, Tasting Table, Slickdeals, 9to5Toys, Bob Vila, Popular Science, ToolGuyd, a Sephora guide, The Shortcut, techresearchonline, Tom's Guide, theworlddata, a Macy's guide, a Wayfair guide, Newegg's own Black Friday release, DealNews' Ulta and LEGO pages, USA Today, Consumer Queen, starwars-fans.com, or dishtsai — that lists the product, the store, and both prices. Three deals were re-checked on the morning of Nov 28 and their prices updated (AirPods Pro 3 at Amazon and Target, MacBook Air M5 at Amazon).</li>
      <li><b>Check the maths.</b> The % off is (usual − sale) ÷ usual. If the two prices don't add up to the claimed discount, the deal doesn't make the page.</li>
      <li><b>Judge whether it is really a deal.</b> NEW LOW means the lowest price tracked. STRONG DEAL means a real cut. ROUTINE means a small cut, or a price that was lower before (the iPad launched at $349 — today's $379 is above launch). INFLATED LIST means the “was” price is puffed up (the Samsung 990 PRO averaged about $213, not $639.99). Macy's and Wayfair price against their own regular prices, which run high — the % off is theirs, but the dollar saving and the sale price itself are what counts, and two Wayfair rugs are marked ROUTINE for exactly that reason.</li>
      <li><b>Compare across stores.</b> Where the same product is on sale twice, both listings stay up and the cheaper one is marked — see “Same product, two prices”.</li>
      <li><b>Show the receipts.</b> Every card names when the price was checked and the source it was read in, with a link to that source.</li>
    </ol>
    <p><b>What we don't do:</b> invent prices, copy another site's listings, or hide the weak deals. ${routine} deals here are routine and ${inflated} ${inflated === 1 ? "has" : "have"} an inflated list price — they are on the page precisely so you can see the difference.</p>
  </article>`;
}

function route() {
  const raw = location.hash || "#/";
  // Shareable searches: #/?q=airpods&cat=Audio&store=Amazon&min=40&max=100&sort=off
  const [path, query] = raw.split("?");
  if (query) {
    const p = new URLSearchParams(query);
    if (p.has("q")) state.q = p.get("q") || "";
    if (p.has("cat") && CATEGORIES.includes(p.get("cat"))) state.cat = p.get("cat");
    if (p.has("store") && STORES.includes(p.get("store"))) state.store = p.get("store");
    if (p.has("min")) state.minOff = Number(p.get("min")) || 0;
    if (p.has("max")) state.maxPrice = Number(p.get("max")) || 0;
    if (p.has("sort")) state.sort = p.get("sort");
  }
  const h = path;
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const on = (h === "#/" && a.dataset.nav === "home") || (h.startsWith("#/compare") && a.dataset.nav === "compare") || (h.startsWith("#/method") && a.dataset.nav === "method");
    a.style.textDecoration = on ? "underline" : "none";
  });
  if (h.startsWith("#/deal/")) renderDetail(decodeURIComponent(h.slice(7)));
  else if (h === "#/compare") renderCompare();
  else if (h === "#/method") renderMethod();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
