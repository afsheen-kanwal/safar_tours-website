SAFAR TOURS — IMAGES DIRECTORY GUIDE
====================================

How Images Work Right Now:
- All pages currently use high-resolution landscape photos with `loading="lazy"` and an automatic SVG gradient mountain fallback (`SafarApp.FALLBACK_SVG` in `js/main.js`) if an external image fails to load or you are testing offline.

How to Add Your Own Local Photos:
1. Place optimized `.jpg` or `.webp` images inside `safar-tours/images/`, organized by region or type if desired:
   - `images/hunza/`
   - `images/skardu/`
   - `images/swat/`
   - `images/neelum-valley/`
   - `images/murree/`
   - `images/packages/`
   - `images/hotels/`
2. Update the `image` URLs inside:
   - `data/packages.json`
   - `data/hotels.json`
   - `js/packages.js` (`DESTINATIONS_INFO`)
   - `js/gallery.js` (`GALLERY_ITEMS`)
   - `index.html` and `pages/blog.html`
   Use relative paths:
   - From root `index.html`: `./images/hunza/attabad.jpg`
   - From `pages/*.html`: `../images/hunza/attabad.jpg`

Performance Tips for an 85+ Lighthouse Score:
- Resize landscape card/gallery images to ~800–1200px wide and hero banners to ~1600px wide.
- Compress `.jpg` / `.webp` files (aim for under ~150–250 KB per image) so mobile users on slower connections get fast load times.