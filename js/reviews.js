/**
 * reviews.js
 * Loads initial reviews from data/reviews.json, merges localStorage user reviews,
 * renders star rating cards, and validates/saves new submissions.
 */

document.addEventListener('DOMContentLoaded', async () => {
  const reviewsGrid = document.getElementById('reviewsGrid');
  const homeTestimonials = document.getElementById('homeTestimonialsGrid');
  const reviewForm = document.getElementById('addReviewForm');

  const STORAGE_KEY = 'safar_reviews';

  function getLocalReviews() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveLocalReviews(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function createReviewCard(rev) {
    return `
      <div class="col-md-6 col-lg-4">
        <article class="surface-card p-4 h-100 d-flex flex-column">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <div>${SafarApp.renderStars(rev.rating)}</div>
            <span class="badge bg-brand-soft">${SafarApp.escapeHtml(rev.destination)}</span>
          </div>
          <p class="small text-muted-custom flex-grow-1 mb-3">"${SafarApp.escapeHtml(rev.comment)}"</p>
          <div class="d-flex justify-content-between align-items-center border-top pt-2">
            <div>
              <strong class="d-block small">${SafarApp.escapeHtml(rev.name)}</strong>
              <span class="small text-muted-custom">${SafarApp.escapeHtml(rev.city || 'Pakistan')}</span>
            </div>
            <small class="text-muted-custom">${SafarApp.escapeHtml(rev.date)}</small>
          </div>
        </article>
      </div>
    `;
  }

  let baseReviews = [];
  try {
    baseReviews = await DataLoader.getReviews();
  } catch {
    baseReviews = [];
  }

  function renderAllReviews() {
    const merged = [...getLocalReviews(), ...baseReviews];

    if (homeTestimonials) {
      homeTestimonials.innerHTML = merged.slice(0, 3).map(createReviewCard).join('');
    }

    if (reviewsGrid) {
      reviewsGrid.innerHTML = merged.map(createReviewCard).join('');
      const avgEl = document.getElementById('averageRatingBadge');
      if (avgEl && merged.length) {
        const avg = (merged.reduce((sum, r) => sum + Number(r.rating), 0) / merged.length).toFixed(1);
        avgEl.textContent = `${avg} / 5.0 (${merged.length} Verified Reviews)`;
      }
    }
  }

  renderAllReviews();

  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reviewName').value.trim();
      const city = document.getElementById('reviewCity').value.trim() || 'Karachi';
      const destination = document.getElementById('reviewDestination').value;
      const rating = parseInt(document.getElementById('reviewRating').value, 10);
      const comment = document.getElementById('reviewComment').value.trim();
      const feedback = document.getElementById('reviewFormFeedback');

      if (name.length < 2 || comment.length < 10 || isNaN(rating) || rating < 1 || rating > 5) {
        feedback.innerHTML = `<div class="alert alert-danger">Please enter your name, a rating (1–5), and at least 10 characters of feedback.</div>`;
        return;
      }

      const newReview = {
        id: 'rev-local-' + Date.now(),
        name,
        city,
        destination,
        rating,
        date: new Date().toISOString().split('T')[0],
        comment
      };

      const saved = getLocalReviews();
      saved.unshift(newReview);
      saveLocalReviews(saved);

      feedback.innerHTML = `<div class="alert alert-success">Thank you! Your review has been published below.</div>`;
      reviewForm.reset();
      renderAllReviews();
    });
  }
});