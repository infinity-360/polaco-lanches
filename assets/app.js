// Links de pedido e contato.
const WHATSAPP = "554430343834";
const ANOTA = "https://pedido.anota.ai/loja/polaco-lanches-sol-nascente-1";
const IFOOD = "https://www.ifood.com.br/delivery/maringa-pr/polaco-lanches-sol-nascente-conjunto-habitacional-sol-nascente/030e1986-d44a-451c-86e9-77839ef7b7e2";
const TOUR = "tour360/index.htm";
const MAP = "https://www.google.com/maps?q=Polaco%20Lanches%20Sol%20Nascente%20Maring%C3%A1&ll=-23.4571001,-51.9103893&z=17&output=embed";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const waLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

/* Barra superior depois do início */
const hero = $("#inicio"), header = $("#top");
const onScroll = () => header.classList.toggle("show", scrollY > hero.offsetHeight * .7);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Aberto ou fechado, sempre no horário de Maringá */
function renderStatus() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  const now = +parts.hour * 60 + +parts.minute;
  const close = day === 0 ? 0 : day >= 5 ? 1410 : 1380;
  const open = day !== 0 && now >= 1080 && now < close;
  let label;
  if (open) label = `Aberto agora, até ${day >= 5 ? "23:30" : "23:00"}`;
  else if (day !== 0 && now < 1080) label = "Fechado, abre hoje às 18:00";
  else if (day === 6) label = "Fechado, abre segunda às 18:00";
  else label = "Fechado, abre amanhã às 18:00";
  $$("[data-status]").forEach(el => { el.textContent = label; el.classList.toggle("open", open); el.classList.toggle("closed", !open); });
  $$(".hours tr").forEach(tr => tr.classList.toggle("today", tr.dataset.days.split(",").includes(String(day))));
}
renderStatus();
setInterval(renderStatus, 60000);

/* Cardápio */
const tabs = $("#tabs"), items = $("#items");
tabs.innerHTML = MENU.map((c, i) => `<button type="button" role="tab" data-i="${i}" aria-selected="${i === 0}">${esc(c.cat)}</button>`).join("");

function renderCat(i) {
  $$("button", tabs).forEach((b, n) => b.setAttribute("aria-selected", n === i));
  items.innerHTML = MENU[i].items.map(([name, desc, price, old, img]) => `
    <article class="item">
      ${img ? `<img src="assets/produtos/${img}" alt="${esc(name)}" width="92" height="92" loading="lazy">` : `<div class="noimg" aria-hidden="true">P</div>`}
      <div>
        <h3>${esc(name)}</h3>
        <p>${esc(desc)}</p>
        <div class="buy">
          <span class="price">${old ? `<s>${brl(old)}</s>` : ""}${brl(price)}</span>
          <span class="order">
            <a class="add anota" href="${ANOTA}" target="_blank" rel="noopener" aria-label="Pedir ${esc(name)} no Anota AI">Anota AI</a>
            <a class="add" href="${IFOOD}" target="_blank" rel="noopener" aria-label="Pedir ${esc(name)} no iFood">iFood</a>
          </span>
        </div>
      </div>
    </article>`).join("");
}
renderCat(0);
tabs.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  renderCat(+b.dataset.i);
  b.scrollIntoView({ inline: "center", block: "nearest" });
  const top = $(".tabs-bar").getBoundingClientRect().top;
  if (top <= 66) scrollTo({ top: scrollY + items.getBoundingClientRect().top - 130 });
});
/* Links, tour 360° e mapa */
$("#anota").href = ANOTA;
$("#ifood").href = IFOOD;
$$("[data-wa]").forEach(a => { a.href = waLink("Olá! Vim pelo site e tenho uma dúvida."); a.target = "_blank"; a.rel = "noopener"; });
const viewer = $("#viewer");
viewer.src = TOUR;
$$(".switch button").forEach(b => b.addEventListener("click", () => {
  $$(".switch button").forEach(x => x.classList.toggle("on", x === b));
  const sv = b.dataset.view === "sv";
  viewer.src = sv ? TOUR : MAP;
  viewer.title = sv ? "Tour virtual 360° da Polaco Lanches" : "Mapa da localização da Polaco Lanches";
}));
$("#year").textContent = new Date().getFullYear();
