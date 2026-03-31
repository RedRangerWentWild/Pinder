function pickRandom(arr, min, max) {
    const count = min + Math.floor(Math.random() * (max - min + 1));
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}
function generateFallback() {
    const names = ['Priya Sharma', 'Rahul Gupta', 'Ananya Singh', 'Karan Mehta', 'Neha Patel', 'Arjun Das'];
    return names.map((name, i) => ({
        id: 'fallback-' + i + '-' + Date.now(),
        name, photo: `https://i.pravatar.cc/400?img=${i + 10}`, city: 'New Delhi, India',
        subjects: pickRandom(SUBJECTS, 1, 2),
        time: TIMES[i % 3],
        technique: TECHNIQUES[i % 4],
        goal: GOALS[i % 3], hours: 3 + i,
        year: '2nd Year',
        score: 50 + i * 8,
    }));
}
function computeScore(partner) {
    const criteria = [
        () => {
            const shared = partner.subjects.filter(s => userProfile.subjects.includes(s)).length;
            if (shared >= 2) return 50;
            if (shared === 1) return 30;
            return 0;
        },
        () => partner.time === userProfile.time ? 25 : 0,
        () => partner.technique === userProfile.technique ? 20 : 0,
        () => Math.abs(partner.hours - userProfile.hours) <= 2 ? 15 : 0,
        () => partner.goal === userProfile.goal ? 10 : 0,
    ];
    return Math.min(criteria.reduce((acc, fn) => acc + fn(), 0), 100);
}
async function fetchPartners(append = false) {
    const loadMoreBtn = document.getElementById('btn-load-more');
    if (append) {
        currentPage++;
        if (loadMoreBtn) {
            loadMoreBtn.disabled = true;
            loadMoreBtn.textContent = 'Loading… ⏳';
        }
    } else {
        currentPage = 1;
        showSkeletons();
    }
    const YEAR_LABELS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
    try {
        const res = await fetch(`https://randomuser.me/api/?results=50&seed=studypartner&page=${currentPage}`);
        const data = await res.json();
        const allPartners = data.results.map(user => ({
            id: user.login.uuid,
            name: user.name.first + ' ' + user.name.last,
            photo: user.picture.large,
            city: user.location.city + ', ' + user.location.country,
            subjects: pickRandom(SUBJECTS, 1, 3),
            technique: pickRandom(TECHNIQUES, 1, 1)[0],
            time: pickRandom(TIMES, 1, 1)[0],
            goal: pickRandom(GOALS, 1, 1)[0],
            hours: Math.floor(Math.random() * 10) + 1,
            year: YEAR_LABELS[Math.floor(Math.random() * 4)],
            score: 0,
        }));
        const scored = allPartners.map(p => ({ ...p, score: computeScore(p) }));
        const filtered = scored.filter(p => p.score >= 50);
        const sorted = filtered.sort((a, b) => b.score - a.score);
        const newBatch = sorted.slice(0, 6);
        if (append) {
            partners.push(...newBatch);
            appendCardsToDeck(newBatch);
        } else {
            partners = newBatch;
        }
    } catch (err) {
        console.warn('API unavailable, using fallback partners.', err);
        const fallback = generateFallback();
        if (append) {
            partners.push(...fallback);
            appendCardsToDeck(fallback);
        } else {
            partners = fallback;
        }
    }
    if (!append) {
        buildDeck();
    } else {
        if (loadMoreBtn) {
            loadMoreBtn.disabled = false;
            loadMoreBtn.textContent = 'Load More Partners 🔄';
        }
    }
}
