/**
 * app.js — Entry point
 * Handles: onboarding form, chip interactions, slider,
 *          action-button wiring, theme toggle, and app initialisation.
 */

/* =============================================
   THEME TOGGLE
   ============================================= */
const btnTheme = document.getElementById('btn-theme');
btnTheme.addEventListener('click', () => {
    const root = document.documentElement;
    const currentTheme = root.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', newTheme);

    // Icon update
    btnTheme.textContent = newTheme === 'light' ? '☀️' : '🌙';
    localStorage.setItem('pinder_theme', newTheme);
});

/* =============================================
   CHIP INTERACTIONS
   ============================================= */
document.querySelectorAll('.chips').forEach(group => {
    const isMulti = group.dataset.multi === 'true';

    group.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            if (isMulti) {
                chip.classList.toggle('selected');
            } else {
                group.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
                chip.classList.add('selected');
            }
        });
    });
});

/* =============================================
   STUDY-HOURS SLIDER
   ============================================= */
const slider = document.getElementById('inp-hours');
const hoursVal = document.getElementById('hours-val');

function updateSlider() {
    const pct = ((slider.value - 1) / 9) * 100;
    slider.style.setProperty('--pct', pct + '%');
    hoursVal.textContent = slider.value;
}

if (slider) {
    slider.addEventListener('input', updateSlider);
    updateSlider(); // set initial gradient
}

/* =============================================
   HELPER — read selected chip values
   ============================================= */
function getSelected(groupId, multi = false) {
    const group = document.getElementById(groupId);
    if (!group) return multi ? [] : null;
    const selected = [...group.querySelectorAll('.chip.selected')].map(c => c.dataset.val);
    return multi ? selected : (selected[0] || null);
}

/* =============================================
   ONBOARDING FORM — validation + submit
   ============================================= */
const btnStart = document.getElementById('btn-start');
if (btnStart) {
    btnStart.addEventListener('click', () => {
        const name = document.getElementById('inp-name').value.trim();
        const hours = parseInt(slider.value, 10);
        const time = getSelected('chips-time');
        const technique = getSelected('chips-technique');
        const subjects = getSelected('chips-subjects', true);
        const goal = getSelected('chips-goal');

        const err = document.getElementById('form-error');

        if (!name || !time || !technique || subjects.length === 0 || !goal) {
            err.classList.add('show');
            return;
        }
        err.classList.remove('show');

        // Populate global state
        userProfile.name = name;
        userProfile.hours = hours;
        userProfile.time = time;
        userProfile.technique = technique;
        userProfile.subjects = subjects;
        userProfile.goal = goal;

        // Show the user's initial in the avatar
        document.getElementById('user-avatar').textContent = name[0].toUpperCase();

        // Transition directly to discover screen with skeletal loaders
        showScreen('discover');
        document.getElementById('bottom-nav').classList.add('show');
        fetchPartners(false);
    });
}

/* =============================================
   ACTION BUTTONS
   ============================================= */
document.getElementById('btn-nope')?.addEventListener('click', throttle(() => triggerSwipe('left'), 600));
document.getElementById('btn-like')?.addEventListener('click', throttle(() => triggerSwipe('right'), 600));
document.getElementById('btn-super')?.addEventListener('click', throttle(() => triggerSwipe('right'), 600)); // Super = like
document.getElementById('btn-undo')?.addEventListener('click', () => doUndo());

/* =============================================
   LOAD MORE BUTTON
   ============================================= */
const btnLoadMore = document.getElementById('btn-load-more');
if (btnLoadMore) {
    btnLoadMore.addEventListener('click', () => {
        fetchPartners(true); // append = true
    });
}

/* =============================================
   INITIALISE
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
    // Restore Theme
    const savedTheme = localStorage.getItem('pinder_theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        const btnThemeBtn = document.getElementById('btn-theme');
        if (btnThemeBtn) btnThemeBtn.textContent = savedTheme === 'light' ? '☀️' : '🌙';
    }

    // Restore any saved matches from previous sessions
    loadMatchesFromStorage();
    renderMatchesGrid();
});
