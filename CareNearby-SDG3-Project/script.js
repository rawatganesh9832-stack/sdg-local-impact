const serviceGrid = document.querySelector("#serviceGrid");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const sortSelect = document.querySelector("#sortSelect");
const resultCount = document.querySelector("#resultCount");
const summaryLine = document.querySelector("#summaryLine");
const emptyState = document.querySelector("#emptyState");
let services = [];
let favourites = JSON.parse(localStorage.getItem("careNearbyFavourites") || "[]");

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
}[char]));

const loadServices = async () => {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    services = await response.json();
    const categories = [...new Set(services.map(({ category }) => category))].sort();
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.append(option);
    });
    renderServices();
  } catch (error) {
    summaryLine.textContent = "The local directory could not be loaded. Open this project using a local web server (for example, VS Code Live Server).";
    serviceGrid.innerHTML = "";
    emptyState.hidden = false;
  }
};

const getVisibleServices = () => {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let visible = services.filter(({ name, area, services: details, category: type }) => {
    const matchesSearch = `${name} ${area} ${details} ${type}`.toLowerCase().includes(searchTerm);
    return matchesSearch && (category === "all" || type === category);
  });
  visible.sort((a, b) => sortSelect.value === "name-desc"
    ? b.name.localeCompare(a.name)
    : a.name.localeCompare(b.name));
  return visible;
};

const renderServices = () => {
  const visible = getVisibleServices();
  resultCount.textContent = visible.length;
  summaryLine.textContent = `Showing ${visible.length} of ${services.length} publicly listed places.`;
  emptyState.hidden = visible.length !== 0;
  serviceGrid.innerHTML = visible.map((place) => {
    const saved = favourites.includes(place.id);
    const mapQuery = encodeURIComponent(`${place.name} ${place.area}`);
    return `
      <article class="service-card">
        <img class="service-photo" src="${escapeHTML(place.image || "images/clinic-reception-illustration.png")}" alt="Illustrative healthcare photo for ${escapeHTML(place.name)}" loading="lazy">
        <div class="photo-note">Illustrative photo · Not a verified photo of this facility</div>
        <div class="card-top">
          <span class="category-pill">${escapeHTML(place.category)}</span>
          <button class="save-button" type="button" data-favourite="${place.id}" aria-pressed="${saved}" aria-label="${saved ? "Remove" : "Add"} ${escapeHTML(place.name)} ${saved ? "from" : "to"} favourites">${saved ? "♥ Saved" : "♡ Save"}</button>
        </div>
        <h3>${escapeHTML(place.name)}</h3>
        <p>${escapeHTML(place.services)}</p>
        <div class="card-meta">⌖ ${escapeHTML(place.area)}</div>
        <div class="card-meta">${escapeHTML(place.verified)}</div>
        <div class="card-links">
          <a href="${escapeHTML(place.mapUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`)}" target="_blank" rel="noopener">View on Google Maps ↗</a>
          <a href="${escapeHTML(place.source)}" target="_blank" rel="noopener">Source ↗</a>
        </div>
      </article>`;
  }).join("");
};

[searchInput, categoryFilter, sortSelect].forEach((control) => {
  control.addEventListener("input", renderServices);
  control.addEventListener("change", renderServices);
});

serviceGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-favourite]");
  if (!button) return;
  const id = Number(button.dataset.favourite);
  favourites = favourites.includes(id) ? favourites.filter((item) => item !== id) : [...favourites, id];
  localStorage.setItem("careNearbyFavourites", JSON.stringify(favourites));
  renderServices();
});

document.querySelector("#feedbackForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const suggestion = Object.fromEntries(new FormData(form).entries());
  const existing = JSON.parse(localStorage.getItem("careNearbySuggestions") || "[]");
  existing.push({ ...suggestion, submittedAt: new Date().toISOString() });
  localStorage.setItem("careNearbySuggestions", JSON.stringify(existing));
  document.querySelector("#formMessage").textContent = "Thank you. Your suggestion has been saved on this device for the project demo.";
  form.reset();
});

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  navLinks.classList.toggle("open", !expanded);
});
navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

loadServices();
