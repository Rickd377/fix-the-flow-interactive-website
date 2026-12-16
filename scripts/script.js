const recFilter = document.getElementById('recommendedFilter');
const savedFilter = document.getElementById('savedFilter');
const cards = document.querySelectorAll("[data-card]");

function syncSelected(selector) {
  for (const option of selector.options) {
    const isCurrent = option.value === selector.value;
    option.toggleAttribute('selected', isCurrent);
    option.hidden = isCurrent;
  }
}

[recFilter, savedFilter].forEach(syncSelected);

recFilter.addEventListener('change', () => {
  const selected = recFilter.value;

  syncSelected(recFilter);

  cards.forEach(card => {
    card.classList.toggle(
      "hidden",
      selected !== "all" && card.dataset.card !== selected
    );
  });
});
