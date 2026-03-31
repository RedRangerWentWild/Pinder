<<<<<<< HEAD
# Pinder — Find Your Study Match 📚🔥

Pinder is a Tinder-inspired web application designed to help students find perfect study partners based on their schedules, goals, and preferred study techniques. It features a swipeable deck interface, real-time compatibility calculation, and a fully responsive design.

![Pinder App Preview](./preview.png) *(Add a screenshot of your app here)*

## 🚀 Purpose
Finding a study partner who matches your vibe and schedule is hard. Pinder solves this by taking your study preferences (subjects, hours, time of day) and instantly calculating compatibility scores with other students, presenting them in an intuitive, gesture-based swipe deck.

## 🔌 API Integration
This project integrates the **[Random User Data API](https://randomuser.me/)** (`https://randomuser.me/api/?results=50`).
- The API is fetched using asynchronous Javascript (`fetch()` with `async/await`).
- The raw randomized user data is dynamically transformed using Higher-Order Functions (`.map()`) into structured "Study Partner" profiles with assigned subjects and study habits.

## ✨ Core Features
- **Dynamic Compatibility Scoring:** Every fetched profile is scored against your onboarding data using an aggregated `.reduce()` algorithm.
- **Swipe Physics:** A fully interactive, physics-based card deck with drag-and-drop support (mouse and touch).
- **Match Filtering & Sorting:** Only profiles with a >50% match score are shown (`.filter()`), and they are sorted from highest to lowest compatibility (`.sort()`).
- **Interactive Matches Search:** A live search bar on the Matches tab to filter connected partners by name.
- **Theme Toggle:** Instantly switch between Dark Mode (default) and Light Mode.
- **Undo Swipe:** Bring back the last swiped card with the undo button.
- **Data Persistence:** Your liked matches are saved to `localStorage` so they aren't lost on refresh.
- **Load More / Pagination:** When the deck runs out, seamlessly fetch and append a new batch of students.

## 🛠️ Technologies Used
- **HTML5:** Semantic architecture split into modular screens.
- **CSS3:** Custom CSS variables, Grid/Flexbox layouts, and advanced animation/transitions. (No frameworks used).
- **Vanilla JavaScript (ES6+):** Complete logic handling modularized across multiple files, utilizing DOM manipulation, Event Listeners, and Higher-Order Array Functions.

---

## ⚙️ How to Run Locally

Because Pinder is built with pure Vanilla HTML/CSS/JS without any build tools, setting it up is incredibly simple:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/pinder.git
   ```
2. **Navigate to the directory:**
   ```bash
   cd pinder
   ```
3. **Open the app:**
   Simply double-click `index.html` to open it in your default web browser.

*(Optional)* For the best experience, you can serve it via a local development server like VS Code's **Live Server** extension to test `localStorage` and `fetch` across mobile network devices.

## 🌐 Deployment
This project is deployment-ready as a static site. You can easily drag and drop the project folder into platforms like **Vercel**, **Netlify**, or **GitHub Pages**.
=======
# Pinder
The ideal study partner, Pinder helps you to find the perfect study partner for you based upon your study preferences ,Pinder finds the most compatible study partners for you.
>>>>>>> 687ba0d57445fb938e5b8f0be60b1e9cafdd78f0
