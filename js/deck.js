function buildDeck() {
  const deckEl = document.getElementById('deck');
  deckEl.innerHTML = '';
  if (partners.length === 0) {
    document.getElementById('empty-state').classList.add('show');
    return;
  }
  document.getElementById('empty-state').classList.remove('show');
  for (let i = partners.length - 1; i >= 0; i--) {
    deckEl.appendChild(createCard(partners[i], i));
  }
  updateCardPositions();
  attachDragToTop();
}
function appendCardsToDeck(newPartners) {
  const deckEl = document.getElementById('deck');
  const startIndex = partners.length - newPartners.length;
  document.getElementById('empty-state').classList.remove('show');
  for (let i = 0; i < newPartners.length; i++) {
    const cardEl = createCard(newPartners[i], startIndex + i);
    cardEl.style.opacity = '0';
    deckEl.insertBefore(cardEl, deckEl.firstChild);
  }
  requestAnimationFrame(() => {
    deckEl.querySelectorAll('.swipe-card').forEach(c => c.style.opacity = '1');
    updateCardPositions();
    attachDragToTop();
  });
}
function createCard(partner, index) {
  const card = document.createElement('div');
  card.className = 'swipe-card';
  card.dataset.index = String(index);
  const streakBadge = partner.hours >= 6
    ? `<div class="streak-badge">🔥 ${partner.hours}h streak</div>`
    : '';
  const subjectTags = partner.subjects
    .map(s => `<span class="tag tag-subject">${s}</span>`)
    .join('');
  card.innerHTML = `
 <img class="card-photo" src="${partner.photo}" alt="${partner.name}" loading="lazy" />
<div class="drag-label drag-like">LIKE</div>
 <div class="drag-label drag-nope">NOPE</div>
<div class="card-body">
<div class="card-name-row">
 <span class="card-name">${partner.name.split(' ')[0]}</span>
 <span class="card-year">${partner.year}</span>
${streakBadge}
</div>
<div class="city-row">📍 ${partner.city}</div>
 <div class="card-tags">
 ${subjectTags}
<span class="tag tag-time">⏰ ${partner.time}</span>
  <span class="tag tag-tech">🎯 ${partner.technique}</span>
 </div>
<div class="compat-bar-wrap">
 <span class="compat-label">Match</span>
 <div class="compat-bar"><div class="compat-fill" style="width:0%"></div></div>
 <span class="compat-pct">${partner.score}%</span>
</div>
</div>
`;
  requestAnimationFrame(() => {
    const fill = card.querySelector('.compat-fill');
    if (fill) fill.style.width = partner.score + '%';
  });
  return card;
}
function updateCardPositions() {
  const deckEl = document.getElementById('deck');
  const cards = [...deckEl.querySelectorAll('.swipe-card:not(.fly-right):not(.fly-left)')];
  if (cards.length === 0) {
    document.getElementById('empty-state').classList.add('show');
    return;
  }
  const visualCards = cards.reverse();
  visualCards.forEach((card, i) => {
    const scale = 1 - i * 0.04;
    const ty = i * 12;
    card.style.transition = 'transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.35s';
    card.style.transform = `scale(${scale}) translateY(${ty}px)`;
    card.style.zIndex = String(visualCards.length - i);
  });
}
function attachDragToTop() {
  const deckEl = document.getElementById('deck');
  const cards = [...deckEl.querySelectorAll('.swipe-card:not(.fly-right):not(.fly-left)')];
  if (cards.length === 0) return;
  const top = cards[cards.length - 1];
  if (top.dataset.dragAttached) return;
  top.dataset.dragAttached = 'true';
  top.addEventListener('mousedown', onDragStart, { passive: false });
  top.addEventListener('touchstart', onDragStart, { passive: false });
}
function onDragStart(e) {
  if (isDragging) return;
  isDragging = true;
  dragCard = e.currentTarget;
  dragCard.classList.add('is-dragging');
  const pt = e.touches ? e.touches[0] : e;
  startX = pt.clientX;
  startY = pt.clientY;
  currentX = 0;
  document.addEventListener('mousemove', onDragMove);
  document.addEventListener('mouseup', onDragEnd);
  document.addEventListener('touchmove', onDragMove, { passive: false });
  document.addEventListener('touchend', onDragEnd);
}
function onDragMove(e) {
  if (!isDragging || !dragCard) return;
  e.preventDefault();
  const pt = e.touches ? e.touches[0] : e;
  currentX = pt.clientX - startX;
  const dy = pt.clientY - startY;
  const rotate = currentX * 0.08;
  dragCard.style.transform = `translate(${currentX}px, ${dy * 0.4}px) rotate(${rotate}deg)`;
  const likeLabel = dragCard.querySelector('.drag-like');
  const nopeLabel = dragCard.querySelector('.drag-nope');
  const THRESHOLD = 80;
  if (currentX > THRESHOLD) {
    likeLabel.style.opacity = String(Math.min((currentX - THRESHOLD) / 60, 1));
    nopeLabel.style.opacity = '0';
  } else if (currentX < -THRESHOLD) {
    nopeLabel.style.opacity = String(Math.min((-currentX - THRESHOLD) / 60, 1));
    likeLabel.style.opacity = '0';
  } else {
    likeLabel.style.opacity = '0';
    nopeLabel.style.opacity = '0';
  }
}
function onDragEnd() {
  if (!isDragging || !dragCard) return;
  isDragging = false;
  document.removeEventListener('mousemove', onDragMove);
  document.removeEventListener('mouseup', onDragEnd);
  document.removeEventListener('touchmove', onDragMove);
  document.removeEventListener('touchend', onDragEnd);
  const SWIPE_THRESHOLD = 100;
  if (currentX > SWIPE_THRESHOLD) {
    swipeCard(dragCard, 'right');
  } else if (currentX < -SWIPE_THRESHOLD) {
    swipeCard(dragCard, 'left');
  } else {
    dragCard.classList.remove('is-dragging');
    dragCard.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
    dragCard.style.transform = '';
    dragCard.querySelector('.drag-like').style.opacity = '0';
    dragCard.querySelector('.drag-nope').style.opacity = '0';
    updateCardPositions();
  }
  dragCard = null;
}
function swipeCard(cardEl, direction) {
  const index = parseInt(cardEl.dataset.index, 10);
  const partner = partners[index];
  lastSwiped = { cardEl, partner, direction };
  cardEl.classList.remove('is-dragging');
  cardEl.removeAttribute('data-drag-attached');
  if (direction === 'right') {
    cardEl.classList.add('fly-right');
    onLike(partner);
  } else {
    cardEl.classList.add('fly-left');
  }
  setTimeout(() => {
    cardEl.remove();
    updateCardPositions();
    attachDragToTop();
  }, 500);
}
function onLike(partner) {
  if (!matchedPartners.some(p => p.id === partner.id)) {
    matchedPartners.push(partner);
    updateMatchesCount();
    saveMatchesToStorage();
  }
  showMatchOverlay(partner);
}
function triggerSwipe(direction) {
  const deckEl = document.getElementById('deck');
  const cards = [...deckEl.querySelectorAll('.swipe-card:not(.fly-right):not(.fly-left)')];
  if (cards.length === 0) return;
  const top = cards[cards.length - 1];
  swipeCard(top, direction);
}
function doUndo() {
  if (!lastSwiped) return;
  const { cardEl, partner, direction } = lastSwiped;
  lastSwiped = null;
  if (direction === 'right') {
    const idx = matchedPartners.findIndex(p => p.id === partner.id);
    if (idx !== -1) {
      matchedPartners.splice(idx, 1);
      updateMatchesCount();
      saveMatchesToStorage();
      renderMatchesGrid();
    }
    document.getElementById('match-overlay').classList.remove('show');
  }
  cardEl.classList.remove('fly-right', 'fly-left');
  cardEl.style.transition = 'none';
  cardEl.style.transform = '';
  const deckEl = document.getElementById('deck');
  deckEl.appendChild(cardEl);
  document.getElementById('empty-state').classList.remove('show');
  updateCardPositions();
  attachDragToTop();
}
