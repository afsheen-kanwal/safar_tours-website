
const DESTINATIONS_INFO = {
  hunza: {
    slug: 'hunza',
    name: 'Hunza Valley',
    region: 'Gilgit-Baltistan',
    altitude: '2,438 m (Karimabad)',
    bestSeason: 'April – October (Cherry Blossom in March–April)',
    weather: 'Spring: 10°C–20°C | Summer: 16°C–27°C | Autumn: 6°C–16°C | Winter: -6°C–4°C',
    image: 'images/packages/packages-d1216ba3.jpg',
    tagline: 'Snow-crowned 7,000m peaks, centuries-old forts, and turquoise Attabad Lake.',
    description:
      'Nestled along the Karakoram Highway, Hunza Valley is celebrated for warm hospitality, terraced apricot orchards, dramatic views of Rakaposhi and Ultar Sar, and turquoise alpine waters.',
    thingsToDo: [
      'Watch golden sunrise and sunset from Duikar (Eagle’s Nest)',
      'Cruise by boat across turquoise Attabad Lake',
      'Tour historic Baltit and Altit Forts in Karimabad',
      'Walk Hussaini Suspension Bridge near Passu Cones',
      'Day excursion to Khunjerab Pass at the Pak-China border (4,693m)'
    ]
  },
  skardu: {
    slug: 'skardu',
    name: 'Skardu & Baltistan',
    region: 'Gilgit-Baltistan',
    altitude: '2,228 m (Deosai up to 4,114 m)',
    bestSeason: 'May – September',
    weather: 'Summer: 15°C–26°C | Autumn: 5°C–15°C | Winter: -10°C–2°C',
    image: 'images/packages/packages-e6bbe094.jpg',
    tagline: 'Gateway to high peaks, cold deserts, and the Land of Giants—Deosai.',
    description:
      'Skardu blends dramatic granite peaks with serene lakes and white sand dunes. From Upper Kachura Lake to the wildflower plateaus of Deosai National Park, Baltistan is an explorer’s dream.',
    thingsToDo: [
      '4x4 Jeep safari across Deosai National Park & Sheosar Lake',
      'Boating and trout lunch at Upper Kachura Lake',
      'Stargazing and sunset at Sarfaranga Cold Desert in Shigar',
      'Visit historic Shigar Fort and valley orchards',
      'Trek to cascading Manthoka Waterfall'
    ]
  },
  swat: {
    slug: 'swat',
    name: 'Swat & Kalam Valley',
    region: 'Khyber Pakhtunkhwa',
    altitude: '2,000 m (Kalam)',
    bestSeason: 'March – November (Winter snow Jan–Feb)',
    weather: 'Spring/Summer: 14°C–25°C | Autumn: 8°C–18°C | Winter: -4°C–7°C',
    image: 'images/packages/packages-70a84018.jpg',
    tagline: 'Lush pine forests, emerald alpine lakes, and roaring river valleys.',
    description:
      'Accessible via the Swat Motorway, Swat leads into Kalam’s dense cedar forests, glacier-fed Mahodand Lake, and Malam Jabba’s mountain slopes.',
    thingsToDo: [
      '4x4 Jeep trip through Ushu Forest to Mahodand Lake',
      'Ride the chairlift and zipline at Malam Jabba Hill Station',
      'Enjoy fresh grilled Swati trout beside Kalam River',
      'Explore valley viewpoints around Fizagat and Kalam'
    ]
  },
  'neelum-valley': {
    slug: 'neelum-valley',
    name: 'Neelum Valley',
    region: 'Azad Jammu & Kashmir',
    altitude: '2,554 m (Arang Kel)',
    bestSeason: 'March – November',
    weather: 'Spring/Summer: 12°C–24°C | Autumn: 6°C–16°C | Winter: -5°C–5°C',
    image: 'images/packages/packages-8260c5f5.jpg',
    tagline: 'Emerald rivers, wooden Kashmiri cottages, and Arang Kel’s hilltop meadows.',
    description:
      'Winding along the crystal-blue Neelum River, this lush valley features roaring waterfalls, scenic stops at Sharda, and the meadow village of Arang Kel.',
    thingsToDo: [
      'Cross by cable car and hike to Arang Kel meadow',
      'Stay in riverfront cottages in Keran',
      'Explore Sharda valley sights and mountain trails',
      'Photograph Dhani and Kutton Jagran Waterfalls'
    ]
  },
  murree: {
    slug: 'murree',
    name: 'Murree & Galiyat',
    region: 'Punjab / KPK Border',
    altitude: '2,291 m (Nathia Gali: 2,410 m)',
    bestSeason: 'Year-Round (Snowfall Jan–Feb)',
    weather: 'Summer: 15°C–24°C | Monsoon: Misty 14°C–20°C | Winter: -2°C–8°C',
    image: 'images/packages/packages-5f8d9f8e.jpg',
    tagline: 'Misty pine trails, colonial hill stations, and quick weekend mountain air.',
    description:
      'Just an hour from Islamabad, Murree, Nathia Gali, and Ayubia offer crisp cedar forests, scenic ridge hikes like Mushkpuri Top, and convenient weekend escapes for families.',
    thingsToDo: [
      'Hike through pine forests to Mushkpuri Top (2,800m)',
      'Walk the scenic Ayubia to Dunga Gali Pipeline Track',
      'Stroll along Nathia Gali and Murree viewpoints',
      'Enjoy crisp mountain evenings in the pines'
    ]
  }
};
Object.values(DESTINATIONS_INFO).forEach((d) => { d.image = safarImg(d.image); });


function createPackageCardHtml(pkg) {
  const detailUrl = `${SafarApp.pagesPrefix}package-detail.html?id=${encodeURIComponent(pkg.id)}`;
  const bookUrl = `${SafarApp.pagesPrefix}booking.html?package=${encodeURIComponent(pkg.id)}`;

  return `
    <div class="col-md-6 col-lg-4">
      <article class="surface-card hover-lift h-100 d-flex flex-column">
        <div class="card-img-wrapper">
          <img src="${pkg.image}" alt="${SafarApp.escapeHtml(pkg.title)}" loading="lazy"
               onerror="this.onerror=null;this.src='${SafarApp.FALLBACK_SVG}';">
          <span class="dest-badge"><i class="bi bi-geo-alt-fill me-1"></i>${SafarApp.escapeHtml(pkg.destination)}</span>
          <span class="price-pill">${SafarApp.formatPKR(pkg.pricePKR)}</span>
        </div>
        <div class="p-4 d-flex flex-column flex-grow-1">
          <div class="d-flex justify-content-between align-items-center small text-muted-custom mb-2">
            <span><i class="bi bi-clock me-1 text-brand-blue"></i>${SafarApp.escapeHtml(pkg.durationLabel)}</span>
            <span><i class="bi bi-people me-1 text-brand-green"></i>${SafarApp.escapeHtml(pkg.groupSize)}</span>
          </div>
          <h3 class="h5 fw-bold mb-2">
            <a href="${detailUrl}" class="text-reset">${SafarApp.escapeHtml(pkg.title)}</a>
          </h3>
          <p class="small text-muted-custom flex-grow-1 mb-3">${SafarApp.escapeHtml(pkg.summary)}</p>
          <div class="d-flex gap-2 mt-auto">
            <a href="${detailUrl}" class="btn btn-outline-brand btn-sm flex-grow-1">View Itinerary</a>
            <a href="${bookUrl}" class="btn btn-brand btn-sm flex-grow-1">Book Now</a>
          </div>
        </div>
      </article>
    </div>
  `;
}

async function initHomePackages() {
  const featuredContainer = document.getElementById('featuredPackagesContainer');
  const quickSearchForm = document.getElementById('homeQuickSearchForm');

  if (quickSearchForm) {
    quickSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dest = document.getElementById('qsDestination').value;
      const duration = document.getElementById('qsDuration').value;
      const budget = document.getElementById('qsBudget').value;

      const params = new URLSearchParams();
      if (dest) params.set('dest', dest);
      if (duration) params.set('days', duration);
      if (budget) params.set('budget', budget);

      window.location.href = `./pages/packages.html?${params.toString()}`;
    });
  }

  if (!featuredContainer) return;

  try {
    const packages = await DataLoader.getPackages();
    featuredContainer.innerHTML = packages.slice(0, 3).map(createPackageCardHtml).join('');
  } catch {
    featuredContainer.innerHTML = `
      <div class="col-12">
        <div class="alert alert-warning">
          Unable to load packages via <code>fetch()</code>. Please open this project using a local web server (such as VS Code Live Server or <code>python -m http.server</code>).
        </div>
      </div>`;
  }
}

async function initPackagesCatalog() {
  const grid = document.getElementById('packagesCatalogGrid');
  if (!grid) return;

  const searchInput = document.getElementById('pkgSearchInput');
  const destSelect = document.getElementById('pkgDestFilter');
  const daysSelect = document.getElementById('pkgDaysFilter');
  const budgetSelect = document.getElementById('pkgBudgetFilter');
  const sortSelect = document.getElementById('pkgSortSelect');
  const resetBtn = document.getElementById('pkgResetBtn');
  const countBadge = document.getElementById('pkgResultCount');

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('dest') && destSelect) destSelect.value = urlParams.get('dest');
  if (urlParams.get('days') && daysSelect) daysSelect.value = urlParams.get('days');
  if (urlParams.get('budget') && budgetSelect) budgetSelect.value = urlParams.get('budget');

  let allPackages = [];

  function applyFiltersAndSort() {
    const keyword = (searchInput?.value || '').trim().toLowerCase();
    const dest = destSelect?.value || 'all';
    const days = daysSelect?.value || 'all';
    const budget = budgetSelect?.value || 'all';
    const sortBy = sortSelect?.value || 'popularity';

    const filtered = allPackages.filter((pkg) => {
      const matchesKeyword =
        !keyword ||
        pkg.title.toLowerCase().includes(keyword) ||
        pkg.destination.toLowerCase().includes(keyword) ||
        pkg.summary.toLowerCase().includes(keyword);

      const matchesDest = dest === 'all' || pkg.destination === dest;

      let matchesDays = true;
      if (days === 'short') matchesDays = pkg.durationDays <= 4;
      else if (days === 'medium') matchesDays = pkg.durationDays >= 5 && pkg.durationDays <= 6;
      else if (days === 'long') matchesDays = pkg.durationDays >= 7;

      let matchesBudget = true;
      if (budget === 'under50') matchesBudget = pkg.pricePKR < 50000;
      else if (budget === '50to80') matchesBudget = pkg.pricePKR >= 50000 && pkg.pricePKR <= 80000;
      else if (budget === 'above80') matchesBudget = pkg.pricePKR > 80000;

      return matchesKeyword && matchesDest && matchesDays && matchesBudget;
    });

    filtered.sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePKR - b.pricePKR;
      if (sortBy === 'price-desc') return b.pricePKR - a.pricePKR;
      if (sortBy === 'duration') return a.durationDays - b.durationDays;
      return b.popularity - a.popularity;
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} Package${filtered.length === 1 ? '' : 's'} Found`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-12">
          <div class="surface-card p-5 text-center">
            <i class="bi bi-search fs-1 text-brand-blue mb-2"></i>
            <h3 class="h5 fw-bold">No matching tour packages found</h3>
            <p class="text-muted-custom mb-3">Try clearing your keyword or expanding your budget and duration filters.</p>
            <button type="button" class="btn btn-brand" id="emptyResetTrigger">Reset All Filters</button>
          </div>
        </div>
      `;
      document.getElementById('emptyResetTrigger')?.addEventListener('click', resetFilters);
      return;
    }

    grid.innerHTML = filtered.map(createPackageCardHtml).join('');
  }

  function resetFilters() {
    if (searchInput) searchInput.value = '';
    if (destSelect) destSelect.value = 'all';
    if (daysSelect) daysSelect.value = 'all';
    if (budgetSelect) budgetSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'popularity';
    applyFiltersAndSort();
  }

  try {
    allPackages = await DataLoader.getPackages();
    applyFiltersAndSort();

    searchInput?.addEventListener('input', applyFiltersAndSort);
    destSelect?.addEventListener('change', applyFiltersAndSort);
    daysSelect?.addEventListener('change', applyFiltersAndSort);
    budgetSelect?.addEventListener('change', applyFiltersAndSort);
    sortSelect?.addEventListener('change', applyFiltersAndSort);
    resetBtn?.addEventListener('click', resetFilters);
  } catch (err) {
    grid.innerHTML = `<div class="col-12"><div class="alert alert-danger">Error loading packages: ${err.message}</div></div>`;
  }
}

async function initPackageDetail() {
  const container = document.getElementById('packageDetailContainer');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const pkgId = params.get('id');

  try {
    const packages = await DataLoader.getPackages();
    const pkg = packages.find((p) => p.id === pkgId) || packages[0];

    document.title = `${pkg.title} | Safar Tours`;

    const itineraryHtml = pkg.itinerary
      .map(
        (item) => `
        <div class="surface-card p-3 mb-3 border-start border-4 border-success">
          <div class="d-flex align-items-center gap-2 mb-1">
            <span class="badge bg-success">Day ${item.day}</span>
            <h4 class="h6 fw-bold mb-0">${SafarApp.escapeHtml(item.title)}</h4>
          </div>
          <p class="small text-muted-custom mb-0">${SafarApp.escapeHtml(item.details)}</p>
        </div>`
      )
      .join('');

    const highlightsHtml = pkg.highlights
      .map((h) => `<li class="mb-2"><i class="bi bi-check-circle-fill text-brand-green me-2"></i>${SafarApp.escapeHtml(h)}</li>`)
      .join('');

    const inclusionsHtml = pkg.inclusions
      .map((inc) => `<li class="mb-2"><i class="bi bi-plus-circle-fill text-brand-green me-2"></i>${SafarApp.escapeHtml(inc)}</li>`)
      .join('');

    const exclusionsHtml = pkg.exclusions
      .map((exc) => `<li class="mb-2"><i class="bi bi-dash-circle-fill text-danger me-2"></i>${SafarApp.escapeHtml(exc)}</li>`)
      .join('');

    container.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-8">
          <div class="surface-card overflow-hidden mb-4">
            <img src="${pkg.image}" alt="${SafarApp.escapeHtml(pkg.title)}" class="w-100" style="max-height: 420px; object-fit: cover;"
                 onerror="this.onerror=null;this.src='${SafarApp.FALLBACK_SVG}';">
            <div class="p-4">
              <div class="d-flex flex-wrap gap-2 mb-2">
                <span class="badge bg-brand-soft px-3 py-2">${SafarApp.escapeHtml(pkg.destination)}</span>
                <span class="badge bg-sky-soft px-3 py-2">${SafarApp.escapeHtml(pkg.durationLabel)}</span>
                <span class="badge bg-secondary-subtle text-body px-3 py-2">Season: ${SafarApp.escapeHtml(pkg.bestSeason)}</span>
              </div>
              <h1 class="h2 fw-bold mb-3">${SafarApp.escapeHtml(pkg.title)}</h1>
              <p class="text-muted-custom">${SafarApp.escapeHtml(pkg.summary)}</p>

              <h2 class="h5 fw-bold mt-4 mb-3">Tour Highlights</h2>
              <ul class="list-unstyled">${highlightsHtml}</ul>
            </div>
          </div>

          <h2 class="h4 fw-bold mb-3">Day-by-Day Itinerary</h2>
          ${itineraryHtml}

          <div class="row g-3 mt-2">
            <div class="col-md-6">
              <div class="surface-card p-4 h-100">
                <h3 class="h5 fw-bold text-brand-green mb-3">What's Included</h3>
                <ul class="list-unstyled small mb-0">${inclusionsHtml}</ul>
              </div>
            </div>
            <div class="col-md-6">
              <div class="surface-card p-4 h-100">
                <h3 class="h5 fw-bold text-danger mb-3">Exclusions</h3>
                <ul class="list-unstyled small mb-0">${exclusionsHtml}</ul>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="surface-card p-4 sticky-top" style="top: 92px;">
            <span class="small text-muted-custom d-block">Starting Price Per Person</span>
            <div class="h2 fw-bold text-brand-green mb-3">${SafarApp.formatPKR(pkg.pricePKR)}</div>

            <ul class="list-unstyled small d-grid gap-2 border-top border-bottom py-3 mb-4">
              <li><i class="bi bi-calendar-week text-brand-blue me-2"></i><strong>Duration:</strong> ${SafarApp.escapeHtml(pkg.durationLabel)}</li>
              <li><i class="bi bi-geo-alt text-brand-blue me-2"></i><strong>Departure:</strong> ${SafarApp.escapeHtml(pkg.departureCity)}</li>
              <li><i class="bi bi-people text-brand-blue me-2"></i><strong>Group Size:</strong> ${SafarApp.escapeHtml(pkg.groupSize)}</li>
              <li><i class="bi bi-sun text-brand-blue me-2"></i><strong>Best Time:</strong> ${SafarApp.escapeHtml(pkg.bestSeason)}</li>
            </ul>

            <a href="./booking.html?package=${encodeURIComponent(pkg.id)}" class="btn btn-brand w-100 py-2 mb-2">
              <i class="bi bi-calendar2-check me-1"></i> Book Now
            </a>
            <a href="https://wa.me/923008245910?text=${encodeURIComponent('Hi Safar Tours! I want details for: ' + pkg.title)}"
               target="_blank" rel="noopener" class="btn btn-outline-success w-100 py-2">
              <i class="bi bi-whatsapp me-1"></i> Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    `;
  } catch (err) {
    container.innerHTML = `<div class="alert alert-danger">Unable to load package details: ${err.message}</div>`;
  }
}

function initDestinationsPages() {
  const destGrid = document.getElementById('destinationsGrid');
  if (destGrid) {
    destGrid.innerHTML = Object.values(DESTINATIONS_INFO)
      .map(
        (d) => `
        <div class="col-md-6 col-lg-4">
          <article class="surface-card hover-lift h-100 d-flex flex-column">
            <div class="card-img-wrapper">
              <img src="${d.image}" alt="${SafarApp.escapeHtml(d.name)}" loading="lazy"
                   onerror="this.onerror=null;this.src='${SafarApp.FALLBACK_SVG}';">
              <span class="dest-badge">${SafarApp.escapeHtml(d.region)}</span>
            </div>
            <div class="p-4 d-flex flex-column flex-grow-1">
              <h2 class="h5 fw-bold mb-1">${SafarApp.escapeHtml(d.name)}</h2>
              <p class="small text-brand-blue fw-semibold mb-2"><i class="bi bi-calendar-event me-1"></i>Best: ${SafarApp.escapeHtml(d.bestSeason)}</p>
              <p class="small text-muted-custom flex-grow-1">${SafarApp.escapeHtml(d.tagline)}</p>
              <a href="./destination-detail.html?dest=${encodeURIComponent(d.slug)}" class="btn btn-brand btn-sm mt-2">
                Explore Destination <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </article>
        </div>`
      )
      .join('');
  }

  const detailMount = document.getElementById('destinationDetailMount');
  if (detailMount) {
    loadDestinationDetail(detailMount);
  }
}

async function loadDestinationDetail(mount) {
  const params = new URLSearchParams(window.location.search);
  const slug = (params.get('dest') || 'hunza').toLowerCase();
  const dest = DESTINATIONS_INFO[slug] || DESTINATIONS_INFO.hunza;

  document.title = `${dest.name} Travel Guide | Safar Tours`;

  let nearbyHotelsHtml = '<p class="small text-muted-custom">Loading recommended hotels...</p>';
  let matchingPackagesHtml = '';

  try {
    const [hotels, packages] = await Promise.all([
      DataLoader.getHotels(),
      DataLoader.getPackages()
    ]);

    const destHotels = hotels.filter(
      (h) =>
        h.destination.toLowerCase() === dest.name.split(' ')[0].toLowerCase() ||
        h.destination.toLowerCase() === dest.slug.replace('-', ' ')
    );

    const chosenHotels = destHotels.length ? destHotels : hotels.slice(0, 2);
    nearbyHotelsHtml = chosenHotels
      .map(
        (h) => `
        <div class="col-md-6">
          <div class="surface-card p-3 h-100 d-flex gap-3 align-items-center">
            <img src="${h.image}" alt="${SafarApp.escapeHtml(h.name)}" class="rounded-3"
                 style="width: 96px; height: 96px; object-fit: cover;"
                 onerror="this.onerror=null;this.src='${SafarApp.FALLBACK_SVG}';">
            <div>
              <h4 class="h6 fw-bold mb-1">${SafarApp.escapeHtml(h.name)}</h4>
              <div class="small mb-1">${SafarApp.renderStars(h.rating)} <span class="ms-1">(${h.rating})</span></div>
              <p class="small text-muted-custom mb-1">${SafarApp.escapeHtml(h.location)}</p>
              <span class="badge bg-brand-soft">${SafarApp.formatPKR(h.pricePerNightPKR)} / night</span>
            </div>
          </div>
        </div>`
      )
      .join('');

    const relatedPkgs = packages.filter(
      (p) =>
        p.destination.toLowerCase() === dest.slug.replace('-', ' ') ||
        dest.name.toLowerCase().includes(p.destination.toLowerCase())
    );

    if (relatedPkgs.length) {
      matchingPackagesHtml = `
        <h2 class="h4 fw-bold mt-5 mb-3">Available Tour Packages for ${SafarApp.escapeHtml(dest.name)}</h2>
        <div class="row g-4">${relatedPkgs.map(createPackageCardHtml).join('')}</div>
      `;
    }
  } catch {
    nearbyHotelsHtml = '<p class="small text-muted-custom">Start a local web server to view live partner hotel recommendations.</p>';
  }

  const thingsList = dest.thingsToDo
    .map((t) => `<li class="mb-2"><i class="bi bi-compass text-brand-blue me-2"></i>${SafarApp.escapeHtml(t)}</li>`)
    .join('');

  mount.innerHTML = `
    <div class="surface-card overflow-hidden mb-4">
      <img src="${dest.image}" alt="${SafarApp.escapeHtml(dest.name)}" class="w-100" style="max-height: 440px; object-fit: cover;"
           onerror="this.onerror=null;this.src='${SafarApp.FALLBACK_SVG}';">
      <div class="p-4 p-lg-5">
        <div class="d-flex flex-wrap gap-2 mb-2">
          <span class="badge bg-brand-soft px-3 py-2">${SafarApp.escapeHtml(dest.region)}</span>
          <span class="badge bg-sky-soft px-3 py-2">Altitude: ${SafarApp.escapeHtml(dest.altitude)}</span>
        </div>
        <h1 class="h2 fw-bold mb-3">${SafarApp.escapeHtml(dest.name)}</h1>
        <p class="lead text-muted-custom">${SafarApp.escapeHtml(dest.description)}</p>

        <div class="row g-3 my-4">
          <div class="col-md-6">
            <div class="p-3 rounded-3 section-alt h-100">
              <h3 class="h6 fw-bold text-brand-green"><i class="bi bi-calendar2-week me-2"></i>Best Season to Visit</h3>
              <p class="small mb-0">${SafarApp.escapeHtml(dest.bestSeason)}</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="p-3 rounded-3 section-alt h-100">
              <h3 class="h6 fw-bold text-brand-blue"><i class="bi bi-cloud-sun me-2"></i>Weather & Temperature</h3>
              <p class="small mb-0">${SafarApp.escapeHtml(dest.weather)}</p>
            </div>
          </div>
        </div>

        <h2 class="h4 fw-bold mb-3">Top Things to Do</h2>
        <ul class="list-unstyled mb-0">${thingsList}</ul>
      </div>
    </div>

    <h2 class="h4 fw-bold mb-3">Recommended Nearby Hotels</h2>
    <div class="row g-3">${nearbyHotelsHtml}</div>

    ${matchingPackagesHtml}
  `;
}

async function initHotelsPage() {
  const grid = document.getElementById('hotelsGrid');
  if (!grid) return;

  const destFilter = document.getElementById('hotelDestFilter');
  const facilityFilter = document.getElementById('hotelFacilityFilter');

  let hotels = [];

  function renderHotels() {
    const dest = destFilter?.value || 'all';
    const fac = facilityFilter?.value || 'all';

    const filtered = hotels.filter((h) => {
      const matchDest = dest === 'all' || h.destination === dest;
      const matchFac =
        fac === 'all' ||
        h.facilities.some((f) => f.toLowerCase().includes(fac.toLowerCase()));
      return matchDest && matchFac;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="col-12"><div class="surface-card p-4 text-center">No hotels match the selected filter.</div></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (h) => `
        <div class="col-md-6 col-lg-4">
          <article class="surface-card hover-lift h-100 d-flex flex-column">
            <div class="card-img-wrapper">
              <img src="${h.image}" alt="${SafarApp.escapeHtml(h.name)}" loading="lazy"
                   onerror="this.onerror=null;this.src='${SafarApp.FALLBACK_SVG}';">
              <span class="dest-badge">${SafarApp.escapeHtml(h.destination)}</span>
              <span class="price-pill">${SafarApp.formatPKR(h.pricePerNightPKR)} / night</span>
            </div>
            <div class="p-4 d-flex flex-column flex-grow-1">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="small">${SafarApp.renderStars(h.rating)}</span>
                <span class="badge bg-sky-soft">${h.rating} / 5.0</span>
              </div>
              <h2 class="h5 fw-bold mb-1">${SafarApp.escapeHtml(h.name)}</h2>
              <p class="small text-muted-custom mb-3"><i class="bi bi-geo-alt me-1"></i>${SafarApp.escapeHtml(h.location)}</p>
              <div class="d-flex flex-wrap gap-1 mb-3">
                ${h.facilities
                  .map((f) => `<span class="badge bg-secondary-subtle text-body fw-normal">${SafarApp.escapeHtml(f)}</span>`)
                  .join('')}
              </div>
              <a href="./booking.html" class="btn btn-outline-brand btn-sm mt-auto">Request Room with Tour</a>
            </div>
          </article>
        </div>`
      )
      .join('');
  }

  try {
    hotels = await DataLoader.getHotels();
    renderHotels();
    destFilter?.addEventListener('change', renderHotels);
    facilityFilter?.addEventListener('change', renderHotels);
  } catch (err) {
    grid.innerHTML = `<div class="col-12"><div class="alert alert-danger">Unable to load hotels: ${err.message}</div></div>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initHomePackages();
  initPackagesCatalog();
  initPackageDetail();
  initDestinationsPages();
  initHotelsPage();
});