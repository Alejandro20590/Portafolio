const filters = document.querySelectorAll(".project-filters button");
const cards = document.querySelectorAll(".case-card");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;

    filters.forEach((item) => {
      const active = item === filter;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    cards.forEach((card) => {
      const visible = category === "todos" || card.dataset.category === category;
      card.classList.toggle("is-filtered-out", !visible);
    });
  });
});

document.querySelectorAll(".case-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".case-card");
    const expanded = card.classList.toggle("is-expanded");
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Contraer caso" : "Expandir caso";
  });
});
