

const GALLERY_ITEMS = [
  {
    category: 'Hunza',
    title: 'Attabad Lake Turquoise Waters',
    location: 'Gojal, Upper Hunza',
    image: 'images/gallery/gallery-d5e39d65.webp'
  },
  {
    category: 'Skardu',
    title: 'Upper Kachura Reflection',
    location: 'Skardu, Baltistan',
    image: 'images/gallery/gallery-79633361.webp'
  },
  {
    category: 'Swat',
    title: 'Emerald Meadows of Kalam',
    location: 'Swat Valley, KPK',
    image: 'images/gallery/gallery-40e4fec6.jpg'
  },
  {
    category: 'Neelum Valley',
    title: 'Arang Kel Alpine Ridge',
    location: 'Kel, Azad Kashmir',
    image: 'images/gallery/gallery-aab051d7.avif'
  },
  {
    category: 'Murree',
    title: 'Misty Pine Trails of Nathia Gali',
    location: 'Galiyat Hills',
    image: 'images/gallery/gallery-9f7253b7.jpg'
  },
  {
    category: 'Hunza',
    title: 'Karakoram Giants at Sunrise',
    location: 'Duikar, Karimabad',
    image: 'images/gallery/gallery-1e00d47b.jpg'
  },
  {
    category: 'Hunza',
    title: 'Spring Blossom Orchards',
    location: 'Altit Village, Hunza',
    image: 'images/gallery/gallery-490bc343.webp'
  },
  {
    category: 'Skardu',
    title: 'Sarfaranga High-Altitude Cold Desert',
    location: 'Shigar Valley, Skardu',
    image: 'images/gallery/gallery-baa67c2a.jpg'
  },
  {
    category: 'Swat',
    title: 'Malam Jabba Forest Slopes',
    location: 'Swat District',
    image: 'images/gallery/gallery-26fd273f.jpg'
  }
];
GALLERY_ITEMS.forEach((item) => { item.image = safarImg(item.image); });


document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const lightboxEl = document.getElementById('galleryLightboxModal');
  const lightboxModal = lightboxEl ? new bootstrap.Modal(lightboxEl) : null;
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxLocation = document.getElementById('lightboxLocation');
  const prevBtn = document.getElementById('lightboxPrevBtn');
  const nextBtn = document.getElementById('lightboxNextBtn');

  let filteredItems = [...GALLERY_ITEMS];
  let currentIndex = 0;

  function renderGallery(category = 'All') {
    filteredItems =
      category === 'All'
        ? [...GALLERY_ITEMS]
        : GALLERY_ITEMS.filter((item) => item.category === category);

    grid.innerHTML = filteredItems
      .map(
        (item, idx) => `
        <div class="col-sm-6 col-lg-4">
          <div class="gallery-item shadow-sm" role="button" tabindex="0" data-index="${idx}" aria-label="View ${SafarApp.escapeHtml(item.title)}">
            <img src="${item.image}" alt="${SafarApp.escapeHtml(item.title)}" loading="lazy"
                 onerror="this.onerror=null;this.src='${SafarApp.FALLBACK_SVG}';">
            <div class="gallery-caption">
              <span class="badge bg-success mb-1">${SafarApp.escapeHtml(item.category)}</span>
              <h3 class="h6 fw-bold mb-0">${SafarApp.escapeHtml(item.title)}</h3>
              <small class="opacity-75">${SafarApp.escapeHtml(item.location)}</small>
            </div>
          </div>
        </div>`
      )
      .join('');

    grid.querySelectorAll('.gallery-item').forEach((card) => {
      const openHandler = () => {
        currentIndex = parseInt(card.getAttribute('data-index'), 10);
        updateLightbox();
        lightboxModal?.show();
      };
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function updateLightbox() {
    const item = filteredItems[currentIndex];
    if (!item || !lightboxImg) return;
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    lightboxImg.onerror = () => {
      lightboxImg.src = SafarApp.FALLBACK_SVG;
    };
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxLocation) lightboxLocation.textContent = `${item.location} (${item.category})`;
  }

  prevBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    updateLightbox();
  });

  nextBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % filteredItems.length;
    updateLightbox();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active', 'btn-brand');
        b.classList.add('btn-outline-brand');
      });
      btn.classList.remove('btn-outline-brand');
      btn.classList.add('active', 'btn-brand');
      renderGallery(btn.getAttribute('data-category'));
    });
  });

  renderGallery('All');
});