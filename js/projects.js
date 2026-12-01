// Filtering — resolve the component when a filter is clicked, so this also
// works when the JSON-backed component is still loading during page startup.
const filters = document.querySelectorAll('.filter-btn');

function wireProjectFilters() {
  const container = document.getElementById('project-filters');
  if (!container) return false;

  container.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-btn');
    const comp = document.querySelector('[data-projects-group]');
    const instance = comp && comp._projectsComponent;
    if (!btn || !instance) return;

    filters.forEach(filter => filter.classList.remove('active'));
    btn.classList.add('active');
    instance.setFilter(btn.getAttribute('data-filter'));
  });
  return true;
}

wireProjectFilters();
