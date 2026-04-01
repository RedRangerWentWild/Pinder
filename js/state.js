const SUBJECTS = ['DSA', 'WAP', 'Maths'];
const TIMES = ['Early Bird', 'Afternoon', 'Night Owl'];
const TECHNIQUES = ['Pomodoro', 'Deep Work', 'Mixed', 'Flashcards'];
const GOALS = ['Exam Prep', 'Concept Building', 'Assignment Help'];

let userProfile = { name: '', hours: 5, time: '', technique: '', subjects: [], goal: '' };
let partners = [];
let matchedPartners = [];
let lastSwiped = null;

let isDragging = false;
let startX = 0;
let startY = 0;
let currentX = 0;
let dragCard = null;
let currentPage = 1;
