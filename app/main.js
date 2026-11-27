// main.js — filter state, sorting, hash routing, and rendering.
// The deal list lives in data.js; views.js turns deals into HTML.

import { CHECKED_NOTE, DEALS, discountOf, savingsOf } from "./data.js";
import { dealCard, dealDetail, emptyState, statsBar } from "./views.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const statsBox = document.getElementById("stats-box");
const searchBox = document.getElementById("search");
const categorySel = document.getElementById("category");
const storeSel = document.getElementById("store");
const discountSel = document.getElementById("min-discount");
const sortSel = document.getElementById("sort");
const clearBtn = document.getElementById("clear-filters");

const CATEGORIES = [...new Set(DEALS.map(function (d) { return d.category; }))].sort();
const STORES = [...new Set(DEALS.map(function (d) { return d.store; }))].sort();

function fillOptions(select, values, allLabel) {
  values.forEach(function (v) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    select.appendChild(opt);
  });
  select.value = allLabel;
}

fillOptions(categorySel, CATEGORIES, "all");
fillOptions(storeSel, STORES, "all");

function currentFilters() {
  return {
    q: searchBox.value.trim().toLowerCase(),
    category: categorySel.value,
    store: storeSel.value,
    minDiscount: Number(discountSel.value),
    sort: sortSel.value,
  };
}

function applyFilters(list, f) {
  let out = list.filter(function (d) {
    if (f.category !== "all" && d.category !== f.category) return false;
    if (f.store !== "all" && d.store !== f.store) return false;
    if (discountOf(d) < f.minDiscount) return false;
    if (f.q && (d.name + " " + d.store + " " + d.category).toLowerCase().indexOf(f.q) === -1) return false;
    return true;
  });
  const byDiscount = function (a, b) { return discountOf(b) - discountOf(a); };
  const bySavings = function (a, b) { return savingsOf(b) - savingsOf(a); };
  const byPriceAsc = function (a, b) { return a.sale - b.sale; };
  const byPriceDesc = function (a, b) { return b.sale - a.sale; };
  if (f.sort === "discount") out = out.slice().sort(byDiscount);
  else if (f.sort === "savings") out = out.slice().sort(bySavings);
  else if (f.sort === "price-asc") out = out.slice().sort(byPriceAsc);
  else if (f.sort === "price-desc") out = out.slice().sort(byPriceDesc);
  return out;
}

function renderList() {
  const f = currentFilters();
  const list = applyFilters(DEALS, f);
  statsBox.innerHTML = statsBar(DEALS);
  grid.innerHTML = list.length ? list.map(dealCard).join("") : emptyState();
  countLine.textContent =
    list.length + " of " + DEALS.length + " deals" +
    (f.q || f.category !== "all" || f.store !== "all" || f.minDiscount > 0
      ? " match your filters"
      : " — all verified 27 Nov 2026");
}

function renderRoute() {
  const hash = window.location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = DEALS.find(function (d) { return d.id === match[1]; });
    if (deal) {
      statsBox.innerHTML = "";
      grid.classList.add("single");
      grid.innerHTML = dealDetail(deal);
      countLine.textContent = "Deal detail — " + deal.name;
      window.scrollTo(0, 0);
      return;
    }
  }
  grid.classList.remove("single");
  renderList();
}

[searchBox, categorySel, storeSel, discountSel, sortSel].forEach(function (el) {
  el.addEventListener("input", renderList);
  el.addEventListener("change", renderList);
});

clearBtn.addEventListener("click", function () {
  searchBox.value = "";
  categorySel.value = "all";
  storeSel.value = "all";
  discountSel.value = "0";
  sortSel.value = "discount";
  renderList();
});

document.getElementById("checked-note").textContent = CHECKED_NOTE;

window.addEventListener("hashchange", renderRoute);
renderRoute();
