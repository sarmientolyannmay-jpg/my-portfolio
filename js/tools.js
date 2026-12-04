
// =========================================
// AUTOMATIC LOGO FALLBACK
// =========================================

document.querySelectorAll('.tool-card').forEach(card => {

    const logo = card.querySelector('img');
    const fallback = card.querySelector('.logo-fallback');

    if (!logo || !fallback) return;

    // Hide fallback when logo loads successfully
    logo.addEventListener('load', () => {
        logo.hidden = false;
        fallback.hidden = true;
    });

    // Show fallback when logo fails
    logo.addEventListener('error', () => {
        logo.hidden = true;
        fallback.hidden = false;
    });

    // Handle already-loaded or cached images
    if (logo.complete) {
        if (logo.naturalWidth > 0) {
            logo.hidden = false;
            fallback.hidden = true;
        } else {
            logo.hidden = true;
            fallback.hidden = false;
        }
    }
});
