


document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('tourBookingForm');
  const packageSelect = document.getElementById('bookingPackage');
  const bookingsListEl = document.getElementById('myBookingsContainer');
  const dateInput = document.getElementById('bookingDate');

  if (!form) return;

  const STORAGE_KEY = 'safar_bookings';
  let packagesMap = {};

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateStr = tomorrow.toISOString().split('T')[0];
  if (dateInput) dateInput.setAttribute('min', minDateStr);

  const activeUser = SafarApp.getCurrentUser();
  if (activeUser) {
    const nameField = document.getElementById('bookingName');
    const emailField = document.getElementById('bookingEmail');
    if (nameField && !nameField.value) nameField.value = activeUser.name || '';
    if (emailField && !emailField.value) emailField.value = activeUser.email || '';
  }

  try {
    const packages = await DataLoader.getPackages();
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedId = urlParams.get('package');

    packages.forEach((pkg) => {
      packagesMap[pkg.id] = pkg;
      const opt = document.createElement('option');
      opt.value = pkg.id;
      opt.textContent = `${pkg.title} (${pkg.durationLabel} — ${SafarApp.formatPKR(pkg.pricePKR)})`;
      if (preselectedId === pkg.id) opt.selected = true;
      packageSelect.appendChild(opt);
    });
  } catch {
    const fallbackOpt = document.createElement('option');
    fallbackOpt.value = 'custom-northern-tour';
    fallbackOpt.textContent = 'Custom Northern Pakistan Tour Package';
    packageSelect.appendChild(fallbackOpt);
  }

  function getSavedBookings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function renderMyBookings() {
    if (!bookingsListEl) return;
    const bookings = getSavedBookings();

    if (bookings.length === 0) {
      bookingsListEl.innerHTML = `
        <div class="surface-card p-4 text-center">
          <i class="bi bi-journal-bookmark fs-1 text-brand-blue mb-2"></i>
          <h3 class="h6 fw-bold">No Saved Booking Requests Yet</h3>
          <p class="small text-muted-custom mb-0">Submit the booking form above and your reservation requests will appear here.</p>
        </div>
      `;
      return;
    }

    bookingsListEl.innerHTML = bookings
      .map(
        (b) => `
        <div class="surface-card p-3 p-md-4 mb-3">
          <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                <span class="badge bg-success">${SafarApp.escapeHtml(b.status)}</span>
                <span class="small text-muted-custom fw-semibold">Ref: #${SafarApp.escapeHtml(b.reference)}</span>
              </div>
              <h4 class="h6 fw-bold mb-1">${SafarApp.escapeHtml(b.packageTitle)}</h4>
              <p class="small text-muted-custom mb-1">
                <i class="bi bi-person me-1"></i>${SafarApp.escapeHtml(b.fullName)} •
                <i class="bi bi-calendar-event ms-2 me-1"></i>${SafarApp.escapeHtml(b.travelDate)} •
                <i class="bi bi-people ms-2 me-1"></i>${b.persons} Person(s)
              </p>
              <p class="small fw-semibold text-brand-green mb-0">Estimated Total: ${SafarApp.formatPKR(b.estimatedTotal)}</p>
            </div>
            <div class="d-flex gap-2">
              <button type="button" class="btn btn-sm btn-outline-brand view-booking-btn" data-id="${b.reference}">
                <i class="bi bi-eye me-1"></i>Details
              </button>
              <button type="button" class="btn btn-sm btn-outline-danger cancel-booking-btn" data-id="${b.reference}">
                <i class="bi bi-x-circle me-1"></i>Cancel
              </button>
            </div>
          </div>
        </div>`
      )
      .join('');

    bookingsListEl.querySelectorAll('.cancel-booking-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ref = btn.getAttribute('data-id');
        const updated = getSavedBookings().filter((item) => item.reference !== ref);
        saveBookings(updated);
        renderMyBookings();
      });
    });

    bookingsListEl.querySelectorAll('.view-booking-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ref = btn.getAttribute('data-id');
        const item = getSavedBookings().find((b) => b.reference === ref);
        if (!item) return;
        const modalBody = document.getElementById('bookingDetailModalBody');
        if (modalBody) {
          modalBody.innerHTML = `
            <ul class="list-unstyled d-grid gap-2 mb-0">
              <li><strong>Reference ID:</strong> #${SafarApp.escapeHtml(item.reference)}</li>
              <li><strong>Package:</strong> ${SafarApp.escapeHtml(item.packageTitle)}</li>
              <li><strong>Traveler Name:</strong> ${SafarApp.escapeHtml(item.fullName)}</li>
              <li><strong>Phone:</strong> ${SafarApp.escapeHtml(item.phone)}</li>
              <li><strong>Email:</strong> ${SafarApp.escapeHtml(item.email)}</li>
              <li><strong>Preferred Travel Date:</strong> ${SafarApp.escapeHtml(item.travelDate)}</li>
              <li><strong>Travelers:</strong> ${item.persons}</li>
              <li><strong>Estimated Total:</strong> ${SafarApp.formatPKR(item.estimatedTotal)}</li>
              <li><strong>Special Notes:</strong> ${SafarApp.escapeHtml(item.notes || 'None')}</li>
            </ul>
          `;
          const modal = new bootstrap.Modal(document.getElementById('bookingDetailModal'));
          modal.show();
        }
      });
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('bookingName').value.trim();
    const phone = document.getElementById('bookingPhone').value.trim();
    const email = document.getElementById('bookingEmail').value.trim();
    const travelDate = document.getElementById('bookingDate').value;
    const persons = parseInt(document.getElementById('bookingPersons').value, 10);
    const pkgId = packageSelect.value;
    const notes = document.getElementById('bookingNotes').value.trim();
    const feedbackEl = document.getElementById('bookingFormFeedback');

    const errors = [];
    if (fullName.length < 3) errors.push('Please enter your full name (at least 3 characters).');
    if (!/^(\+92|0)?3\d{9}$/.test(phone.replace(/[\s-]/g, ''))) {
      errors.push('Please enter a valid Pakistani mobile number (e.g., 03001234567 or +923001234567).');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Please enter a valid email address.');
    }
    if (!travelDate || travelDate < minDateStr) {
      errors.push('Please select a future travel date.');
    }
    if (isNaN(persons) || persons < 1 || persons > 30) {
      errors.push('Number of persons must be between 1 and 30.');
    }
    if (!pkgId) {
      errors.push('Please choose a tour package.');
    }

    if (errors.length > 0) {
      feedbackEl.innerHTML = `
        <div class="alert alert-danger">
          <ul class="mb-0 ps-3">${errors.map((err) => `<li>${err}</li>`).join('')}</ul>
        </div>`;
      return;
    }

    const selectedPkg = packagesMap[pkgId];
    const unitPrice = selectedPkg ? selectedPkg.pricePKR : 45000;
    const packageTitle = selectedPkg ? selectedPkg.title : packageSelect.options[packageSelect.selectedIndex].text;

    const newBooking = {
      reference: 'ST-' + Math.floor(100000 + Math.random() * 900000),
      fullName,
      phone,
      email,
      travelDate,
      persons,
      packageId: pkgId,
      packageTitle,
      estimatedTotal: unitPrice * persons,
      notes,
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString()
    };

    const existing = getSavedBookings();
    existing.unshift(newBooking);
    saveBookings(existing);

    feedbackEl.innerHTML = `
      <div class="alert alert-success">
        <strong>Booking Request Received!</strong> Your reference number is <strong>#${newBooking.reference}</strong>. Our team will follow up shortly.
      </div>`;

    form.reset();
    renderMyBookings();
  });

  renderMyBookings();
});