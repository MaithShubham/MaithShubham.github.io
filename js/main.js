/* =========================================================
   Shubham Maithani: portfolio scripts
   1. Highlight cards content (edit text here)
   2. Story viewer (opens when a highlight is tapped)
   3. Now Playing bar
   4. Scroll reveal
   ========================================================= */


/* ---------- 1. Highlight cards ----------
   Every card is taken from a CV pointer. Keep one idea per card.
   tag = small label, big = headline number, title = one line, text = the detail. */
const STORIES = {
  sony: {
    name: 'Sony Music India',
    bg: 'linear-gradient(170deg, #4862B8, #22305F)',
    cards: [
      { tag: 'Album launch', big: '10M+', title: 'Impressions for Talwiinder’s London album launch',
        text: 'Executed a London album-launch activation for artist Talwiinder, drawing coverage from 100+ global outlets.' },
      { tag: 'Vinyl', big: '1,500', title: 'Copies of a Bollywood vinyl sold in 2 months',
        text: 'Conceptualized and executed it end to end: theme, tracklist, artwork and overseas rollout.' },
      { tag: 'Streaming', big: '200K → 240K', title: 'Followers on Sony’s Bollywood Top 50 Spotify playlist',
        text: 'Grew the playlist for diaspora markets in 3 months.' },
      { tag: 'Diaspora markets', big: '~60%', title: 'Growth in the USA in FY27',
        text: 'Geo-targeted Meta and TikTok campaigns in diaspora-dense regions across the USA, UK, Canada, Australia & UAE, plus artist features on BBC Asian Network, BritAsia TV and Tamil Culture.' }
    ]
  },
  kotak: {
    name: 'Kotak Mahindra Bank',
    bg: 'linear-gradient(170deg, #7A5BB0, #33265A)',
    cards: [
      { tag: 'The role', big: '₹80–85 Cr', title: 'Monthly revenue my marketing contributed to',
        text: 'Drove digital and offline marketing for Kotak Home Loan & Forex Services as Product Marketing Manager. Shifted campaigns to intent- and format-led communication: +22% engagement, +19% CTR.' },
      { tag: 'Remittance', big: '₹4.9 Cr', title: 'Revenue against a ₹2.1 Cr target',
        text: 'Acquired 8,000 new Remittance customers, with 3,000 repeat users and a 2.1% CTR sustained across Google and Meta for 3 months.' },
      { tag: 'Remittance · Award', big: 'Bronze', title: 'afaqs! BankFin 360 Awards 2026',
        text: 'For the cross-sell Remittance campaign. Also launched an AI-led micro-drama content series to drive top-funnel engagement for Remittance.' },
      { tag: 'Home Loans', big: '+15%', title: 'Increase in disbursals',
        text: 'Simplified the digital loan application journey and added drop-off recovery. A full-funnel festive campaign delivered a +4% uplift in brand recall.' }
    ]
  },
  intern: {
    name: 'Internships & Projects',
    bg: 'linear-gradient(170deg, #2F8C8A, #173E41)',
    cards: [
      { tag: 'Galderma (Cetaphil) · GRAD 1.0', big: '#1', title: 'National Winner, out of 18,000+ participants',
        text: 'Traced Cetaphil’s consideration-to-trial gap to low skin-type awareness, and designed a diagnosis-led trial ecosystem: quick-commerce quiz, dermatologist sessions, smart sampling.' },
      { tag: 'P&G · Market research', big: '43', title: 'Stores researched for Pampers',
        text: 'Analyzed SKUs, demand, distribution and margins, and built a dual-priced GTM strategy for new SKUs. Placed Top 10 out of 400+ students.' },
      { tag: 'GODESI Foods · Marketing intern', big: '50+', title: 'In-depth consumer interviews',
        text: 'Factor analysis to find what drives impulse purchases at POS, plus in-store audits across 10+ Tea Post outlets.' }
    ]
  }
};


/* ---------- 2. Story viewer ---------- */
const story = document.querySelector('.story');
const frame = story.querySelector('.story__frame');
const bars  = story.querySelector('.story__bars');
const who   = story.querySelector('.story__who');
const body  = story.querySelector('.story__body');
const closeBtn = story.querySelector('.story__close');
let current = null;   // which highlight is open
let index = 0;        // which card inside it
let opener = null;    // the button that opened it (focus goes back there on close)

function renderCard() {
  const s = STORIES[current];
  const c = s.cards[index];
  frame.style.setProperty('--story-bg', s.bg);
  who.textContent = s.name;
  bars.innerHTML = s.cards.map((_, i) => `<span class="${i <= index ? 'on' : ''}"></span>`).join('');
  body.innerHTML = `
    <span class="story__tag">${c.tag}</span>
    <p class="story__big">${c.big}</p>
    <h3 class="story__title">${c.title}</h3>
    <p class="story__text">${c.text}</p>`;
  // Restart the little "pop" animation on every card
  body.style.animation = 'none'; body.offsetHeight; body.style.animation = '';
}

function openStory(key, btn) {
  current = key; index = 0; opener = btn;
  story.hidden = false;
  document.body.style.overflow = 'hidden';   // stop the page scrolling behind
  renderCard();
  closeBtn.focus();
}
function closeStory() {
  story.hidden = true;
  document.body.style.overflow = '';
  if (opener) opener.focus();
}
function nextCard() {
  if (index < STORIES[current].cards.length - 1) { index++; renderCard(); }
  else closeStory();                         // past the last card = close, like Instagram
}
function prevCard() {
  if (index > 0) { index--; renderCard(); }
}

document.querySelectorAll('.hl').forEach(btn =>
  btn.addEventListener('click', () => openStory(btn.dataset.story, btn)));
closeBtn.addEventListener('click', closeStory);
let justSwiped = false;   // stops a swipe from also counting as a tap
story.querySelector('.story__tap--next').addEventListener('click', () => { if (!justSwiped) nextCard(); });
story.querySelector('.story__tap--prev').addEventListener('click', () => { if (!justSwiped) prevCard(); });
story.addEventListener('click', e => { if (e.target === story) closeStory(); });   // click outside the card

document.addEventListener('keydown', e => {
  if (story.hidden) return;
  if (e.key === 'Escape') closeStory();
  if (e.key === 'ArrowRight') nextCard();
  if (e.key === 'ArrowLeft') prevCard();
});

// Swipe left/right on phones
let touchX = null;
frame.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
frame.addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) {
    (dx < 0 ? nextCard : prevCard)();
    justSwiped = true;
    setTimeout(() => { justSwiped = false; }, 350);
  }
  touchX = null;
});


/* ---------- 3. Now Playing bar ----------
   Shows once the header has scrolled away. IntersectionObserver watches
   the hero without running code on every scroll, which keeps things fast. */
const hero = document.querySelector('.hero');
const npBar = document.querySelector('.np-bar');
if (hero && npBar && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => { npBar.hidden = entry.isIntersecting; }, { threshold: 0.1 })
    .observe(hero);
}


/* ---------- 5. About: the road trip ----------
   The car drives to each milestone, stops, and that milestone lights up.
   It only runs while the section is on screen (saves battery), and not at all
   for people who've turned on "reduce motion" on their phone. */
const journey = document.querySelector('.journey');
if (journey) {
  const car = journey.querySelector('.journey__car');
  const stops = [...journey.querySelectorAll('.stop')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let step = 0, timer = null, running = false;

  // Put the car on top of stop number i's dot
  function parkAt(i) {
    const dot = stops[i].querySelector('.stop__dot').getBoundingClientRect();
    const box = journey.getBoundingClientRect();
    car.style.left = (dot.left - box.left + dot.width / 2) + 'px';
    car.style.top  = (dot.top  - box.top  + dot.height / 2) + 'px';
  }
  function highlight(i) {
    stops.forEach((s, n) => s.classList.toggle('is-active', n === i));
  }

  function drive() {
    if (!running) return;
    car.style.opacity = 1;                             // in case we paused mid-fade
    parkAt(step);                                      // CSS animates the move (0.9s)
    timer = setTimeout(() => {
      highlight(step);                                 // arrived: light up the milestone
      const isLast = step === stops.length - 1;
      timer = setTimeout(() => {
        if (isLast) {
          // Pause at "Now", then fade out and restart from Dehradun
          car.style.opacity = 0;
          timer = setTimeout(() => {
            car.style.transition = 'none'; step = 0; parkAt(0);
            car.offsetHeight;                          // apply the jump instantly
            car.style.transition = ''; car.style.opacity = 1;
            highlight(-1);
            timer = setTimeout(drive, 400);
          }, 400);
        } else {
          step++; drive();
        }
      }, isLast ? 2800 : 1500);                        // how long the car waits at each stop
    }, 900);
  }

  if (reduceMotion) {
    // No animation: car parked at the current job, which is highlighted
    parkAt(stops.length - 1); highlight(stops.length - 1);
  } else {
    parkAt(0);
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) { running = true; drive(); }
      else if (!entry.isIntersecting && running) { running = false; clearTimeout(timer); }
    }, { threshold: 0.3 }).observe(journey);
  }

  // Layout changes (phone rotated, window resized): re-park the car without animating
  window.addEventListener('resize', () => {
    car.style.transition = 'none';
    parkAt(reduceMotion ? stops.length - 1 : step);
    car.offsetHeight; car.style.transition = '';
  });
}


/* ---------- 4. Scroll reveal ----------
   Elements with class "reveal" fade up when they come into view. */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-in'));
}
