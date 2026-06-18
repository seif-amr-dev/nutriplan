# 🥗 NutriPlan - Dynamic Health Dashboard (Meals, Scanner & Food Log)

NutriPlan is a dynamic, fully responsive **Single Page Application (SPA)** designed to help users search for recipes, simulate barcode food scanning, and track daily nutritional intake. It fetches real-time live data from external web APIs.

---

## ✨ Features

* **🔍 Meals & Recipes Finder:** Dynamically fetches real-time meal recipes from the **TheMealDB API**. It includes a real-time search bar optimized with **Debouncing** to save bandwidth, alongside smooth category filtering.
* **📷 Product Scanner:** Simulates product barcode scanning by requesting live food databases through the **Open Food Facts API**.
* **📊 Food Log & Macronutrients Tracker:** An interactive logger that allows users to add meals, view them in a structured table, and calculate total daily Calories, Protein, and Carbs instantly with full UI re-rendering and item deletion.
* **📱 Single Page Application (SPA) UX:** Seamless switching between tabs from the sidebar via pure JavaScript DOM handling, eliminating page reloads and keeping the app blazing fast.

---

## 🛠️ Tech Stack

* **HTML5** (Semantic Architecture)
* **CSS3** (Custom Responsive Layouts)
* **Bootstrap 5** (Grid System & Modern UI Components)
* **Bootstrap Icons** (Vector Icon Pack)
* **JavaScript (ES6+)**:
    * Asynchronous JS (`Async/Await` & `Fetch API`)
    * Dynamic DOM Manipulation & `Dataset Attributes`
    * Advanced Event Handling (`Click`, `Input`, `Keypress`)
    * Optimization Performance via **Debouncing**

---

## 🚀 How to Run

1. Clone this repository:
   ```bash
   git clone [https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git](https://github.com/seif-amr-dev/nutriplan.git)