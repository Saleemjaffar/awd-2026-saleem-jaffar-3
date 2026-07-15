#  WEB DEVALOPEMENT ASSIGNMENT 2 PART ii

##  Overview

This repository contains solutions for four JavaScript tasks assigned during my Web Development Internship. The tasks focus on modern JavaScript concepts such as object methods, URL handling, asynchronous programming, promises, and ES6 modules.

---

##  Project Files

- `task1.js` – Product Inventory Dashboard
- `task2.js` – URL Filter Builder
- `task3.js` – Weather App using Async/Await
- `grades.js` – Functions for calculating average, grade, and fetching student scores
- `main.js` – Imports functions from `grades.js` and displays the student's result

---

##  Task Descriptions

### Task 1 – Product Inventory Dashboard
- Used `Object.keys()` to display product names.
- Used `Object.values()` to calculate total stock.
- Used `Object.entries()` to display product details.
- Added a new product and displayed the updated inventory.

### Task 2 – URL Filter Builder
- Built a query string using `URLSearchParams`.
- Generated a complete product search URL.
- Parsed the query string back into key-value pairs.
- Checked if the price filter was active.

### Task 3 – Weather App with Async/Await
- Fetched live weather data using `fetch()`.
- Used `async/await` for asynchronous programming.
- Implemented `try`, `catch`, and `finally` for error handling.
- Displayed the current temperature for a city.

### Task 4 – Modular Student Grade System
- Created reusable functions using ES6 modules.
- Calculated the average score of a student.
- Determined the student's grade.
- Simulated an API call using `Promise` and `setTimeout`.
- Displayed the final result using `async/await`.

---

##  Technologies Used

- JavaScript (ES6+)
- Node.js
- ES Modules
- Fetch API
- Promise
- Async/Await

---

##  How to Run

### Run Tasks 1–3

```bash
node task1.js
node task2.js
node task3.js
```

### Run Task 4

Create a `package.json` file:

```json
{
  "type": "module"
}
```

Then run:

```bash
node main.js
```

---

##  JavaScript Concepts Covered

- Object.keys()
- Object.values()
- Object.entries()
- URLSearchParams
- Template Literals
- Arrow Functions
- Async/Await
- Fetch API
- Promises
- ES6 Modules (Import/Export)
- Error Handling (try/catch/finally)

---

## 👨 Author

**Saleem Jaffar**

Web Development Intern