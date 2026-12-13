/* =========================================================
   Shubham Maithani: portfolio scripts
   Kept small on purpose. The site works without JS;
   this only adds the "Now Playing" bar behaviour.
   ========================================================= */

// Show the "Now Playing" bar only once the hero has scrolled out of view.
// IntersectionObserver tells us when an element enters/leaves the screen,
// without running code on every scroll (which keeps the page fast).
const hero = document.querySelector('.hero');
const npBar = document.querySelector('.np-bar');

if (hero && npBar && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      // Hero visible → hide bar. Hero gone → show bar.
      npBar.hidden = entry.isIntersecting;
    },
    { threshold: 0.15 } // "visible" means at least 15% of the hero is on screen
  );
  observer.observe(hero);
}
