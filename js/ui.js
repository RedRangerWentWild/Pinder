/**
 * ui.js — Screen navigation, match overlay, confetti, matches grid,
 *          search filter with debounce, localStorage persistence
 */

/* ── Utilities ───────────────────────────────── */
function throttle(fn, limit) {
    let inThrottle;
    return (...args) => {
        if (!inThrottle) {
            fn(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/** debounce: delays fn execution until `delay` ms after last call */
function debounce(fn, delay) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

/* ── Skeleton loaders ────────────────────────── */
function showSkeletons() {
    const deckEl = document.getElementById('deck');
    if (!deckEl) return;
    deckEl.innerHTML = '';
    for (let i = 2; i >= 0; i--) {
        const skel = document.createElement('div');
        skel.className = 'skeleton-card shadow-card';
        const ty = i * 12;
        const scale = 1 - i * 0.04;
        skel.style.transform = `scale(${scale}) translateY(${ty}px)`;
        skel.style.zIndex = String(3 - i);
        skel.innerHTML = `
            <div class="skeleton-photo"></div>
            <div class="skeleton-body">
                <div class="skeleton-line" style="width: 60%"></div>
                <div class="skeleton-line short"></div>
                <div style="margin-top:auto;display:flex;gap:4px;">
                    <span class="skeleton-line tag"></span>
                    <span class="skeleton-line tag" style="width: 80px"></span>
                </div>
            </div>
        `;
        deckEl.appendChild(skel);
    }
}

/* ── Screen switcher ─────────────────────────── */
function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const mapping = {
        onboarding: 'screen-onboarding',
        loading: 'screen-loading',
        discover: 'screen-discover',
        matches: 'screen-matches',
    };
    const el = document.getElementById(mapping[name]);
    if (el) el.classList.add('active');
}

function switchTab(tab) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    if (tab === 'discover') {
        showScreen('discover');
        document.getElementById('nav-discover').classList.add('active');
    } else {
        showScreen('matches');
        document.getElementById('nav-matches').classList.add('active');
        // Clear search and render full list when switching to matches
        const searchEl = document.getElementById('inp-search');
        if (searchEl) searchEl.value = '';
        renderMatchesGrid();
    }
}

/* ── Match overlay ───────────────────────────── */
function showMatchOverlay(partner) {
    const overlay = document.getElementById('match-overlay');

    document.getElementById('match-partner-name').textContent = partner.name.split(' ')[0];
    document.getElementById('match-name-display').textContent = partner.name;
    document.getElementById('match-pct-display').textContent = partner.score + '% compatibility';
    document.getElementById('match-partner-photo').src = partner.photo;
    document.getElementById('match-user-photo').src =
        `https://ui-avatars.com/api/?name=${encodeURIComponent(userProfile.name)}&background=FF4458&color=fff&size=200`;

    overlay.classList.add('show');
    spawnConfetti();
}

document.getElementById('btn-keep-swiping').addEventListener('click', () => {
    document.getElementById('match-overlay').classList.remove('show');
});

/* ── Confetti ────────────────────────────────── */
function spawnConfetti() {
    const overlay = document.getElementById('match-overlay');
    const colors = ['#FF4458', '#FF6B35', '#FFD700', '#4ade80', '#818cf8', '#f472b6'];
    overlay.querySelectorAll('.confetti-piece').forEach(c => c.remove());

    for (let i = 0; i < 60; i++) {
        const el = document.createElement('div');
        el.className = 'confetti-piece';
        el.style.cssText = `
      left: ${Math.random() * 100}%;
      top: -20px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      --tx: ${(Math.random() - 0.5) * 200}px;
      --rot: ${Math.random() * 720}deg;
      animation-delay: ${Math.random() * 0.8}s;
      animation-duration: ${2 + Math.random() * 1.5}s;
      transform: rotate(${Math.random() * 360}deg);
    `;
        overlay.appendChild(el);
    }
}

/* ── Matches grid (accepts optional pre-filtered array) ── */
function renderMatchesGrid(list) {
    const grid = document.getElementById('matches-grid');
    const empty = document.getElementById('matches-empty');

    // Default to full list when no argument passed
    const toRender = list !== undefined ? list : matchedPartners;

    if (toRender.length === 0) {
        grid.innerHTML = '';
        empty.style.display = 'flex';
        return;
    }
    empty.style.display = 'none';

    grid.innerHTML = toRender.map(p => `
    <div class="match-card">
      <img class="match-card-photo" src="${p.photo}" alt="${p.name}" loading="lazy" />
      <div class="match-card-body">
        <div class="match-card-name">${p.name.split(' ')[0]}</div>
        <div class="match-card-pct">🔥 ${p.score}% match</div>
        <div class="match-card-tags">
          ${p.subjects.map(s => `<span class="match-card-tag">${s}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function updateMatchesCount() {
    document.getElementById('matches-count').textContent = matchedPartners.length;
}

/* ── Search — uses .filter() HOF with debounce ─ */
function filterMatches(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
        renderMatchesGrid();          // show all when empty
        return;
    }

    // HOF — .filter(): keep only partners whose name includes the search query
    const results = matchedPartners.filter(p =>
        p.name.toLowerCase().includes(q)
    );
    renderMatchesGrid(results);
}

const debouncedFilter = debounce(filterMatches, 300);

// Wire search input once DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const searchEl = document.getElementById('inp-search');
    if (searchEl) {
        searchEl.addEventListener('input', e => debouncedFilter(e.target.value));
    }
});

/* ── localStorage persistence ────────────────── */
const STORAGE_KEY = 'pinder_matches';

function saveMatchesToStorage() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(matchedPartners));
    } catch (_) { /* quota exceeded — silently skip */ }
}

function loadMatchesFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const stored = JSON.parse(raw);
        if (Array.isArray(stored) && stored.length > 0) {
            matchedPartners.push(...stored);
            updateMatchesCount();
        }
    } catch (_) { /* corrupt data — silently skip */ }
}
