{
const $ = (s, r = document) => r.querySelector(s), main = $('#main'), cartEl = $('#cart');
const S = v => { const n = Math.round(v * 100) / 100; return 'US$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) };
const pic = (n, alt) => `<img src="img/${n}.webp" alt="${alt}" width="1200" height="1000">`;
const price = p => `<div class="price">${p.from ? 'From ' : ''}${S(p.price)}</div>`;
const card = p => `<a class="card" href="#${p.id}"><div class="pic">${pic(p.img, '')}</div><h3>${p.name}</h3><p>${p.line}</p>${price(p)}</a>`;
const by = id => PRODUCTS.find(p => p.id === id);
const rate = (n, plan) => { const t = TIERS.find(t => n >= t[0]) || TIERS[3]; return plan === 'Free' ? 0 : plan === 'Max' ? t[2] : Math.round((t[1] + (plan === 'Plus2' ? SECOND_SIM : 0)) * 100) / 100 };
const nodeRate = plan => NODE_PRICE[plan === 'Plus2' ? 'Plus' : plan], planName = p => p === 'Plus2' ? 'Plus with 2 SIMs' : p;

/* ---------- drawings ---------- */
const radioSvg = `<svg viewBox="0 0 560 300" role="img" aria-label="A gateway reaches the cloud through two cellular networks, LoRa nodes on site, and Wi-Fi">
<g fill="none" stroke="#ff5a1f" stroke-width="5" stroke-linecap="round"><path d="M250 120A60 60 0 0 1 310 120M228 98A91 91 0 0 1 332 98M206 76A122 122 0 0 1 354 76"/></g>
<g fill="none" stroke="#fff" stroke-width="3"><path d="M236 166H120"/><path d="M324 166H440" stroke-dasharray="3 9" stroke-linecap="round"/><path d="M280 200V250"/></g>
<rect x="236" y="132" width="88" height="68" rx="6" fill="#fff"/><rect x="246" y="146" width="68" height="34" fill="#17181a"/><circle cx="304" cy="156" r="4" fill="#ff5a1f"/>
<g fill="#fff"><circle cx="108" cy="166" r="12"/><circle cx="452" cy="146" r="12"/><circle cx="470" cy="186" r="12"/></g><path d="M324 166L452 146M324 166L470 186" stroke="#fff" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>
<g fill="#fff" font-size="18" font-weight="600" text-anchor="middle"><text x="280" y="28">NB-IoT and LTE-M, two SIMs</text><text x="95" y="206">Wi-Fi</text><text x="470" y="228">LoRa nodes</text><text x="280" y="276">Your wired sensors</text></g></svg>`;
const powerSvg = `<svg viewBox="0 0 560 230" role="img" aria-label="Sensor power is on only for short readings, and off in between">
<path d="M10 170H550" stroke="#17181a" stroke-width="3"/><g fill="#ff5a1f">${[40, 170, 300, 430].map(x => `<rect x="${x}" y="60" width="26" height="110"/>`).join('')}</g><g fill="#17181a">${[66, 196, 326, 456].map(x => `<rect x="${x}" y="162" width="${x === 456 ? 90 : 104}" height="8"/>`).join('')}</g>
<g font-size="18" font-weight="600" fill="#17181a"><text x="40" y="44">Sensor on, reading taken</text><text x="83" y="148" font-weight="400">off</text><text x="213" y="148" font-weight="400">off</text><text x="343" y="148" font-weight="400">off</text><text x="10" y="206" font-weight="400">Time</text></g></svg>`;
const secSvg = `<svg viewBox="0 0 560 210" role="img" aria-label="Secure chip in the device, then an encrypted link, then certificate check at the platform">
<path d="M130 84H430" stroke="#17181a" stroke-width="22"/><path d="M130 84H430" stroke="#ff5a1f" stroke-width="12" stroke-dasharray="14 10"/>
<g fill="#17181a"><rect x="30" y="34" width="100" height="100" rx="8"/><rect x="430" y="34" width="100" height="100" rx="8"/><path d="M250 72h60v46h-60z"/></g><path d="M263 74V58a17 17 0 0 1 34 0v16" fill="none" stroke="#17181a" stroke-width="8"/>
<g fill="none" stroke="#fff" stroke-width="5"><rect x="58" y="62" width="44" height="44" rx="4"/><path d="M58 74H44M58 94H44M102 74h14M102 94h14M70 62V48M90 62V48M70 106v14M90 106v14"/><path d="M456 86l16 16 32-34" stroke-width="8"/></g>
<g font-size="18" font-weight="600" text-anchor="middle" fill="#17181a"><text x="80" y="164">Secure chip</text><text x="280" y="164">TLS 1.2 link</text><text x="480" y="164">Certificate check</text></g></svg>`;
const wave = Array.from({ length: 49 }, (_, i) => 1.1 + .22 * Math.sin(i / 5) + (i > 26 && i < 40 ? 1.05 * Math.exp(-((i - 32) ** 2) / 14) : 0));
const X = i => 44 + i * 12.2, Y = v => 190 - v * 66, pts = wave.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
const dash = `<div class="dash"><div class="bar"><b>Pump station 2</b><span>Sample data</span></div>
<div class="kp"><div>Water level<b>1.24 m</b></div><div>Battery<b>12.7 V</b></div><div>Signal<b>Good</b></div></div>
<svg viewBox="0 0 650 224" role="img" aria-label="Sample water level over 24 hours with one peak above the alarm level"><g stroke="#d3d7db">${[0, 1, 2].map(v => `<path d="M44 ${Y(v)}H632"/>`).join('')}</g><path d="M44 ${Y(2)}H632" stroke="#17181a" stroke-width="2" stroke-dasharray="7 6"/><polygon points="44,190 ${pts} ${X(48)},190" fill="#ff5a1f" opacity=".16"/><polyline points="${pts}" fill="none" stroke="#ff5a1f" stroke-width="4" stroke-linejoin="round"/>
<g font-size="15" fill="#54595f"><text x="6" y="${Y(0) + 5}">0 m</text><text x="6" y="${Y(1) + 5}">1 m</text><text x="6" y="${Y(2) + 5}">2 m</text><text x="44" y="214">00:00</text><text x="318" y="214">12:00</text><text x="590" y="214">24:00</text><text x="52" y="${Y(2) - 8}">Alarm level</text></g></svg>
<ul><li><span>16:00 Level above 2 m, email sent</span><span class="pill w">Alarm</span></li><li><span>16:05 Relay 1 on, pump started</span><span class="pill">Control</span></li><li><span>17:30 Level back to normal</span><span class="pill">Cleared</span></li></ul></div>`;

/* ---------- views ---------- */
const home = () => `
<section class="hero"><div class="wrap"><div class="t"><h1>Cyber Secure* IoT gateways with an integrated cloud platform</h1><p>For smart cities, environmental monitoring and industrial sites. See your data, get alerts and control equipment from one place.</p><div class="row"><a class="btn" href="#gateway">Choose your gateway</a><a class="btn alt" href="#plans">See plans</a></div><p class="fine">* <a href="#security">How our security works</a></p></div><img src="img/hero.webp" alt="QIoTix QEdge Gateway, Logger LP and LoRa Node on a DIN rail" width="2000" height="1500"></div></section>
<section class="band facts"><dl class="wrap"><div><dt>Gateways from</dt><dd>${S(MODELS.analog.price)}</dd><dt>cellular and Wi-Fi</dt></div><div><dt>Platform</dt><dd>Free for 5 boxes</dd><dt>on your own SIM</dt></div><div><dt>Delivery</dt><dd>Within 30 days</dd><dt>of purchase</dt></div><div><dt>Warranty</dt><dd>1 year</dd><dt>on every device</dt></div></dl></section>
<section class="band"><div class="wrap"><div class="head"><h2>Pick the box for your site</h2><a class="btn alt" href="#shop">All products</a></div><div class="cards">${['gateway', 'logger-lp', 'ethernet-node', 'lora-node'].map(i => card(by(i))).join('')}</div></div></section>
<section class="caps">
<div class="cap a"><h2>Multi-generation rugged hardware</h2><p>Built on the gateways BluGraph has developed over several generations. The gateway has 3 kV mains isolation, surge protection on its field inputs and a hardware watchdog, in a DIN-rail enclosure.</p>${pic('gateway-relay-full', 'QEdge Gateway with relays and four antennas')}</div>
<div class="cap b"><h2>State-of-the-art radio</h2><p>NB-IoT, LTE-M, LoRa, Wi-Fi and GPS in one gateway. With two SIMs, it changes network by itself when one fails.</p>${radioSvg}</div>
<div class="cap c"><h2>Power-optimised designs</h2><p>Logger LP runs from a 12 V battery and a solar panel. It powers a sensor only while it takes a reading.</p>${powerSvg}</div>
<div class="cap d"><h2>Cyber security on every plan</h2><p>Each box has its own certificate, and the gateway keeps the key in a secure chip. Data is encrypted on the Free plan too.</p>${secSvg}</div></section>
<section class="band a"><div class="wrap two"><div><h2>Your data, alerts and controls in QLog</h2><p>Every box connects to the QLog platform. Readings are stored on the gateway during a network outage and sent when the connection returns.</p><div class="row"><a class="btn" href="#platform">See the platform</a></div></div>${dash}</div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Kits for common jobs</h2><p>Each kit costs less than its parts bought separately.</p></div><div class="cards three">${PRODUCTS.filter(p => p.kind === 'Kits').map(card).join('')}</div></div></section>`;

const shop = () => `<section class="band"><div class="wrap"><div class="head"><h1>Shop</h1><p>Prices are in US dollars.</p></div>${[...new Set(PRODUCTS.map(p => p.kind))].map(k => `<h2 class="kind">${k}</h2><div class="cards${PRODUCTS.filter(p => p.kind === k).length === 3 ? ' three' : ''}">${PRODUCTS.filter(p => p.kind === k).map(card).join('')}</div>`).join('')}</div></section>`;

const cfg = { model: 'full', comms: 'full', extras: new Set, choice: 0 };
const cfgPrice = p => p.id !== 'gateway' ? p.price : MODELS[cfg.model].price + (cfg.comms === 'full' ? FULL_COMMS : [...cfg.extras].reduce((a, e) => a + EXTRAS[e].price, 0));
const cfgDesc = p => p.id === 'gateway' ? MODELS[cfg.model].name + ', ' + (cfg.comms === 'full' ? 'Full comms' : ['1 SIM', ...[...cfg.extras].map(e => EXTRAS[e].name)].join(', ')) : p.choice ? p.choice[cfg.choice] : '';
const opt = (type, name, v, on, t, s, r) => `<label class="opt"><input type="${type}" id="${name}-${v}" name="${name}" value="${v}" ${on ? 'checked' : ''}><span>${t}${s ? `<small>${s}</small>` : ''}</span>${r ? `<b>${r}</b>` : ''}</label>`;
const product = p => `<section class="band"><div class="wrap prod"><div class="pic" id="pic"></div><div class="buy"><h1>${p.name}</h1><p>${p.line}</p><div class="buy" id="opts"></div>
<div class="tot" id="tot"></div><div class="row"><input class="qty" id="qty" type="number" min="1" max="999" value="1" aria-label="Quantity"><button class="btn" id="add">Add to cart</button></div>
<p>Delivery within 30 days of purchase. 1 year warranty. <a href="#support">Details</a></p>${p.box ? '<p class="tip"><b>SIM data:</b> use your own SIM on the Free plan, or choose SIM data for 1 or 2 SIMs in the cart.</p>' : p.nodes ? `<p class="tip">On Plus each LoRa Node is ${S(NODE_PRICE.Plus)} a month, and on Max ${S(NODE_PRICE.Max)}.</p>` : ''}
<h2 style="font-size:20px;margin-top:12px">Specifications</h2><table class="spec"><tbody>${p.spec.map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</tbody></table></div></div></section>`;
function drawProduct(p) {
  const g = p.id === 'gateway', full = cfg.comms === 'full', sum = [...cfg.extras].reduce((a, e) => a + EXTRAS[e].price, 0);
  const many = !full && cfg.extras.size > 1;
  $('#pic').innerHTML = pic(g ? `gateway-${cfg.model}-${full || many ? 'full' : 'one'}` : p.img, p.name + (g ? ', ' + MODELS[cfg.model].name : ''));
  const f = document.activeElement?.id;
  $('#opts').innerHTML = g ? `<fieldset><legend>Inputs and outputs</legend>${Object.entries(MODELS).map(([k, m]) => opt('radio', 'model', k, cfg.model === k, m.name, m.io, S(m.price))).join('')}</fieldset>
<fieldset><legend>Radios and power</legend>${opt('radio', 'comms', 'one', !full, '1 SIM', 'NB-IoT, LTE-M and Wi-Fi, mains power', 'Included')}${opt('radio', 'comms', 'full', full, 'Full comms', 'Adds a second SIM with failover, LoRa, GPS antenna and 12 V DC input', '+' + S(FULL_COMMS))}</fieldset>
${full ? '' : `<fieldset><legend>Add single options</legend><div class="g2">${Object.entries(EXTRAS).map(([k, e]) => opt('checkbox', 'extra', k, cfg.extras.has(k), e.name, '', '+' + S(e.price))).join('')}</div></fieldset>${sum >= FULL_COMMS ? `<p class="tip">These options cost ${S(sum)}. Full comms includes all four for ${S(FULL_COMMS)}.</p>` : ''}`}`
    : p.choice ? `<fieldset><legend>Version</legend>${p.choice.map((c, i) => opt('radio', 'choice', i, cfg.choice === i, c, i ? '8 isolated inputs' : '8 relays', '')).join('')}</fieldset>` : '';
  if (f) document.getElementById(f)?.focus();
  const n = cfgPrice(p);
  $('#tot').innerHTML = `<div><b>${S(n)}</b>for each unit</div>${p.was ? `<div><b>${S(p.was - p.price)}</b>saved on the parts</div>` : ''}`;
}

const platform = () => `<section class="band a"><div class="wrap two"><div><h1>QLog, one platform for every box</h1><p>Sign in to see live readings, set alarm levels, switch relays and download data. Firmware is updated over the air on every plan.</p><div class="row"><a class="btn" href="#plans">Compare plans</a></div></div>${dash}</div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Security from the chip to the cloud</h2><a class="btn alt" href="#security">How our security works</a></div><div class="sec">${[
  ['One identity per box', 'Every box has its own X.509 certificate. A lost unit can be revoked without touching the others.'],
  ['Keys in a secure chip', 'The gateway stores its private key in hardware, not in a file.'],
  ['Encrypted link', 'All traffic to the platform uses TLS 1.2, with the box and the platform checking each other.'],
  ['Signed updates', 'Firmware images are signed. If an update fails, the previous version can be restored.'],
  ['Safer sign-in', 'Two-factor sign-in on Plus and Max, and single sign-on on Max.'],
  ['A record of changes', 'The audit log is kept for 90 days on Plus and 5 years on Max.']].map(r => `<div><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join('')}</div></div></section>`;

const cols = l => `<div class="sec">${l.map(r => `<div><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join('')}</div>`;
const table = (rows, label) => `<div class="scroll" tabindex="0" role="region" aria-label="${label}"><table class="cmp"><thead><tr>${rows[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const security = () => `<section class="band a"><div class="wrap two"><div><h1>${SECURITY.title}</h1><p>${SECURITY.intro}</p></div>${secSvg}</div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Built into the gateway</h2></div>${cols(SECURITY.gateway)}</div></section>
<section class="band a"><div class="wrap"><div class="head"><h2>Authentication: who can connect</h2></div>${cols(SECURITY.authn)}</div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Authorisation: what each person can do</h2><p>You give each user one of four roles.</p></div>${table(SECURITY.roles, 'User roles')}</div></section>
<section class="band a"><div class="wrap"><div class="head"><h2>How the platform protects your data</h2></div>${cols(SECURITY.platform)}</div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Security in each plan</h2><a class="btn alt" href="#plans">Compare plans</a></div>${table([['Security feature', 'Free', 'Plus', 'Max'], ...PLAN_ROWS.filter(r => SECURITY.planRows.includes(r[0]))], 'Security in each plan')}</div></section>`;

const calc = { n: 12, nodes: 0, sim: false, monthly: false };
const plans = () => `<section class="band"><div class="wrap"><div class="head"><h1>Plans and prices</h1><p>Pay for each box that connects to the cloud. Expansion boards are not charged.</p></div>
<div class="plans"><div class="plan a"><h2>Free</h2><div class="n">${S(0)}</div><p>Up to 5 boxes for each account, on your own SIM.</p></div><div class="plan d"><h2>Plus</h2><div class="n">From ${S(TIERS[0][1])}</div><p>Per box per month for 200 boxes or more, and ${S(TIERS[3][1])} for 1 to 9. Data for one SIM included.</p></div><div class="plan b"><h2>Max</h2><div class="n">From ${S(TIERS[0][2])}</div><p>Per box per month for 200 boxes or more, and ${S(TIERS[3][2])} for 1 to 9. Data for both SIMs included.</p></div></div>
<div class="scroll" tabindex="0" role="region" aria-label="Plan comparison"><table class="cmp"><thead><tr><th>What you get</th><th>Free</th><th>Plus</th><th>Max</th></tr></thead><tbody>${PLAN_ROWS.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></section>
<section class="band b"><div class="wrap calc"><div class="in"><h2>Estimate your subscription</h2><label for="c-n"><span>Boxes: <span id="c-nv"></span></span><input type="range" id="c-n" min="1" max="250" value="${calc.n}"></label><label for="c-nodes"><span>LoRa Nodes: <span id="c-nodesv"></span></span><input type="range" id="c-nodes" min="0" max="100" value="${calc.nodes}"></label>
<div class="row pick"><label class="opt"><input type="checkbox" id="c-sim" ${calc.sim ? 'checked' : ''}><span>Second SIM on Plus</span></label><label class="opt"><input type="checkbox" id="c-mon" ${calc.monthly ? 'checked' : ''}><span>Pay monthly (+20%)</span></label></div></div><div class="out" id="out" aria-live="polite"></div></div></section>`;
function drawCalc() {
  $('#c-nv').textContent = calc.n; $('#c-nodesv').textContent = calc.nodes;
  $('#out').innerHTML = ['Free', 'Plus', 'Max'].map(pl => {
    if (pl === 'Free') return `<div><span>Free</span><b>${calc.n > FREE_LIMIT ? 'Up to 5 boxes' : S(0)}</b></div>`;
    const r = rate(calc.n, pl) + (pl === 'Plus' && calc.sim ? SECOND_SIM : 0), m = (r * calc.n + NODE_PRICE[pl] * calc.nodes) * (calc.monthly ? 1 + MONTHLY_EXTRA : 1);
    return `<div><span>${pl}</span><b>${S(Math.round(m * 100) / 100)} a month</b><small>${S(r)} for each box${calc.nodes ? `, ${S(NODE_PRICE[pl])} for each LoRa Node` : ''}${calc.monthly ? ', plus 20%' : `. Billed ${S(m * 12)} a year`}</small></div>`;
  }).join('');
}
const support = () => `<section class="band"><div class="wrap"><div class="head"><h1>Delivery, warranty and help</h1></div><div class="sec">
<div><h2>Delivery</h2><p>We deliver within 30 days of purchase.</p></div>
<div><h2>1 year warranty</h2><p>Every device has a 1 year warranty. For a warranty claim, contact us first, then ship the unit back to our office in Singapore.</p></div>
<div><h2>Talk to us</h2><p>Email <a href="mailto:contact@blugraph.com">contact@blugraph.com</a><br>Call <a href="tel:+6565688211">+65 6568 8211</a></p></div></div></div></section>
<section class="band a"><div class="wrap two"><div><h2>Send warranty units to</h2><p>BluGraph Technologies Pte Ltd<br>7 Gambas Crescent<br>Ark@Gambas #09-24<br>Singapore 757087</p></div><div><h2 style="margin-bottom:18px">Before you ship</h2><p>Tell us the product name and what went wrong. We may be able to fix it remotely, because settings and firmware can be updated over the air.</p></div></div></section>`;

/* ---------- cart ---------- */
let cart = { items: [], plan: 'Free' };
try { const c = JSON.parse(localStorage.getItem('qiotix-cart-usd')); if (c && Array.isArray(c.items)) cart = { plan: ['Free', 'Plus', 'Max'].includes(c.plan) ? c.plan : 'Free', items: c.items.filter(i => by(i.id) && i.q > 0).map(i => ({ id: i.id, d: String(i.d), n: +i.n, img: String(i.img), q: +i.q })) } } catch { }
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
function drawCart(msg = '') {
  const c = cart.items, sum = c.reduce((a, i) => a + i.n * i.q, 0), boxes = c.reduce((a, i) => a + (by(i.id).box || 0) * i.q, 0), nodes = c.reduce((a, i) => a + (by(i.id).nodes || 0) * i.q, 0);
  if (boxes > FREE_LIMIT && cart.plan === 'Free') cart.plan = 'Plus';
  try { localStorage.setItem('qiotix-cart-usd', JSON.stringify(cart)) } catch { }
  $('#count').textContent = c.reduce((a, i) => a + i.q, 0);
  const yr = (rate(boxes, cart.plan) * boxes + nodeRate(cart.plan) * nodes) * 12, tot = sum + yr;
  cartEl.innerHTML = `<div class="ci"><div class="ch"><h2 id="cart-t">Cart</h2><button class="lnk" data-close>Close</button></div>${!c.length ? '<p>Your cart is empty.</p><a class="btn" href="#shop" data-close>Browse products</a>' : `
${c.map((i, k) => `<div class="li"><img src="img/${esc(i.img)}.webp" alt=""><div><b>${by(i.id).name}</b><small>${esc(i.d)}</small><input class="qty" id="q-${k}" data-q="${k}" type="number" min="1" max="999" value="${i.q}" aria-label="Quantity of ${by(i.id).name}"><button class="lnk" data-rm="${k}">Remove</button></div><b>${S(i.n * i.q)}</b></div>`).join('')}
${boxes ? `<fieldset><legend>SIM data and platform plan for ${boxes} ${boxes > 1 ? 'boxes' : 'box'}</legend>${['Free', 'Plus', 'Plus2', 'Max'].filter(p => p !== 'Free' || boxes <= FREE_LIMIT).map(p => opt('radio', 'plan', p, cart.plan === p, planName(p), { Free: 'No SIM data. Use your own SIM', Plus: 'SIM data for 1 SIM included', Plus2: 'SIM data for both SIMs, for gateways with a second SIM slot', Max: 'SIM data for both SIMs included' }[p], p === 'Free' ? S(0) : S(rate(boxes, p)) + ' a month each')).join('')}<small>Plus and Max are billed yearly.</small></fieldset>` : ''}
<div class="sum"><span>Hardware</span><span>${S(sum)}</span></div>${yr ? `<div class="sum"><span>${planName(cart.plan)}, first year</span><span>${S(yr)}</span></div>` : ''}<div class="sum big"><span>Total</span><span>${S(tot)}</span></div>
<button class="btn" data-pay>Check out</button><p role="status" class="${msg ? 'tip' : ''}">${msg}</p>`}</div>`;
}
cartEl.addEventListener('click', e => {
  const t = e.target; if (t === cartEl || t.closest('[data-close]')) return cartEl.close();
  if (t.dataset.rm) { cart.items.splice(t.dataset.rm, 1); drawCart() }
  if ('pay' in t.dataset) drawCart('This is a preview, so nothing was ordered. Checkout will open when the store is connected to Shopify.');
});
cartEl.addEventListener('change', e => { const t = e.target; if (t.dataset.q) cart.items[t.dataset.q].q = Math.min(999, Math.max(1, Math.round(+t.value) || 1)); if (t.name === 'plan') cart.plan = t.value; const id = t.id; drawCart(); document.getElementById(id)?.focus() });
$('#open-cart').onclick = () => { drawCart(); cartEl.showModal() };

/* ---------- routing and events ---------- */
let cur;
const views = { home, shop, platform, security, plans, support };
function route() {
  const h = location.hash.slice(1); if (h === 'main') return;
  cur = by(h); const v = cur ? h : views[h] ? h : 'home';
  if (cur) { cfg.choice = 0; main.innerHTML = product(cur); drawProduct(cur) } else main.innerHTML = views[v]();
  if (v === 'plans') drawCalc();
  document.querySelectorAll('nav a').forEach(a => a.toggleAttribute('aria-current', a.hash.slice(1) === (cur ? 'shop' : v)));
  scrollTo(0, 0); if (h) main.focus({ preventScroll: true });
}
main.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'c-n') calc.n = +t.value; else if (t.id === 'c-nodes') calc.nodes = +t.value; else if (t.id === 'c-sim') calc.sim = t.checked; else if (t.id === 'c-mon') calc.monthly = t.checked;
  if (t.id.startsWith('c-')) return drawCalc();
  if (t.name === 'model') cfg.model = t.value; else if (t.name === 'comms') cfg.comms = t.value; else if (t.name === 'choice') cfg.choice = +t.value; else if (t.name === 'extra') t.checked ? cfg.extras.add(t.value) : cfg.extras.delete(t.value); else return;
  drawProduct(cur);
});
main.addEventListener('click', e => {
  if (e.target.id !== 'add') return;
  const q = Math.min(999, Math.max(1, Math.round(+$('#qty').value) || 1)), d = cfgDesc(cur), n = cfgPrice(cur), old = cart.items.find(i => i.id === cur.id && i.d === d);
  if (old) old.q += q; else cart.items.push({ id: cur.id, d, n, q, img: $('#pic img').getAttribute('src').slice(4, -5) });
  drawCart(); cartEl.showModal();
});
addEventListener('hashchange', route); route(); drawCart();
}
