// main.js

import {
  calculateAverage,
  getGrade,
  fetchStudentScores,
} from "./grades.js";

async function showStudentResult() {
  try {
    const studentId = 101;

    const scores = await fetchStudentScores(studentId);

    const average = calculateAverage(scores);

    const grade = getGrade(average);

    console.log(
      `Student ${studentId} — Average: ${average.toFixed(1)} — Grade: ${grade}`
    );
  } catch (error) {
    console.log("Something went wrong:", error.message);
  }
}

showStudentResult();