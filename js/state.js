/**
 * state.js — Global application state
 * All mutable state lives here so other modules can import/modify it.
 */

const SUBJECTS = ['DSA', 'WAP', 'Maths'];
const TIMES = ['Early Bird', 'Afternoon', 'Night Owl'];
const TECHNIQUES = ['Pomodoro', 'Deep Work', 'Mixed', 'Flashcards'];
const GOALS = ['Exam Prep', 'Concept Building', 'Assignment Help'];

// Filled during onboarding
let userProfile = {
  name: '',
  hours: 4,
  time: null,
  technique: null,
  subjects: [],
  goal: null,
};

// Processed partner list (top 6 after filter + sort)
let partners = [];

// Partners the user swiped right on
let matchedPartners = [];

// Last swiped card — used for undo
let lastSwiped = null; // { cardEl, partner, direction }

// Drag state
let isDragging = false;
let startX = 0;
let startY = 0;
let currentX = 0;
let dragCard = null;

// Pagination state for fetch API
let currentPage = 1;
