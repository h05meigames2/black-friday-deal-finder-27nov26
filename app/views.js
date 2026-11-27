// views.js — renders deal cards, the deal detail page, and the stats bar.
// Pure view code: it takes deals and filter state and returns HTML strings.

import { DEALS, SIGNAL_LABELS, discountOf, money, savingsOf } from "./data.js";

export function signalClass(signal) {
  return "signal-" + signal;
}

export function dealCard(deal) {
  const pct = discountOf(deal);
  const save = savingsOf(deal);
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-top"><span class="store-badge store-' + deal.store.toLowerCase().replace(/[^a-z]/g, "") + '">' + deal.store + '</span>' +
    '<span class="signal ' + signalClass(deal.signal) + '">' + SIGNAL_LABELS[deal.signal] + '</span></div>' +
    '<h3 class="card-name"><a href="#/deal/' + deal.id + '">' + deal.name + '</a></h3>' +
    '<p class="card-cat">' + deal.category + '</p>' +
    '<div class="card-prices"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual"><s>' + money(deal.usual) + '</s></span>' +
    '<span class="pct">-' + pct + '%</span></div>' +
    '<p class="card-save">You save ' + money(save) + '</p>' +
    '<p class="card-evidence">' + deal.evidence + '</p>' +
    '<p class="card-checked">Checked ' + deal.checked + ' · ' + deal.source + '</p>' +
    '<div class="card-actions"><a class="btn-store" href="' + deal.url + '" target="_blank" rel="noopener">View at ' + deal.store + ' &rarr;</a>' +
    '<a class="btn-detail" href="#/deal/' + deal.id + '">Why this deal?</a></div>' +
    '</article>'
  );
}

export function dealDetail(deal) {
  const pct = discountOf(deal);
  const save = savingsOf(deal);
  const sameCategory = DEALS.filter(function (d) {
    return d.id !== deal.id && d.category === deal.category;
  }).sort(function (a, b) { return discountOf(b) - discountOf(a); }).slice(0, 3);
  const compare = sameCategory.length
    ? '<section class="compare"><h2>More ' + deal.category + ' deals</h2>' +
      sameCategory.map(function (d) {
        return '<p><strong>' + d.name + '</strong> (' + d.store + '): ' + money(d.sale) + ' (was ' + money(d.usual) + ', -' + discountOf(d) + '%) — <a href="#/deal/' + d.id + '">why this deal?</a> · <a href="' + d.url + '" target="_blank" rel="noopener">view at ' + d.store + '</a></p>';
      }).join("") + '</section>'
    : "";
  return (
    '<article class="detail">' +
    '<p class="crumbs"><a href="#/">&larr; All deals</a> · ' + deal.category + ' · ' + deal.store + '</p>' +
    '<h2>' + deal.name + '</h2>' +
    '<p><span class="signal ' + signalClass(deal.signal) + '">' + SIGNAL_LABELS[deal.signal] + '</span></p>' +
    '<div class="detail-prices"><span class="sale big">' + money(deal.sale) + '</span>' +
    '<span class="usual"><s>' + money(deal.usual) + '</s></span>' +
    '<span class="pct big">-' + pct + '%</span></div>' +
    '<p class="detail-save">You save ' + money(save) + ' off the usual price.</p>' +
    '<h3>Is it really a deal?</h3><p>' + deal.evidence + '</p>' +
    '<h3>Where the price was read</h3>' +
    '<p>Checked <strong>' + deal.checked + '</strong> from <strong>' + deal.source + '</strong> (' + deal.sourceDate + '). ' +
    'The store link below opens the product search at ' + deal.store + ' — confirm the price at checkout, Black Friday prices move fast.</p>' +
    '<p><a class="btn-store" href="' + deal.url + '" target="_blank" rel="noopener">Buy at ' + deal.store + ' — ' + money(deal.sale) + ' &rarr;</a></p>' +
    compare +
    '</article>'
  );
}

export function statsBar(deals) {
  const totalSave = deals.reduce(function (sum, d) { return sum + savingsOf(d); }, 0);
  const best = deals.reduce(function (a, b) { return discountOf(b) > discountOf(a) ? b : a; }, deals[0]);
  const newLows = deals.filter(function (d) { return d.signal === "new-low"; }).length;
  return (
    '<div class="stats">' +
    '<div class="stat"><span class="stat-num">' + deals.length + '</span><span class="stat-label">verified deals</span></div>' +
    '<div class="stat"><span class="stat-num">' + money(Math.round(totalSave)) + '</span><span class="stat-label">total savings if you bought one of each</span></div>' +
    '<div class="stat"><span class="stat-num">-' + discountOf(best) + '%</span><span class="stat-label">deepest cut: ' + best.name + '</span></div>' +
    '<div class="stat"><span class="stat-num">' + newLows + '</span><span class="stat-label">new all-time lows</span></div>' +
    '</div>'
  );
}

export function emptyState() {
  return '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
}
