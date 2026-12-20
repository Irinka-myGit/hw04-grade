
// grade.js - grade for a score from 0 to 100

const score = 100;
let grade;

if (score >= 91) {
    grade = "A";
  } else if (score >= 51) {
    grade = "B";
  } else {
    grade = "F";
  }
const result = score >= 51 ? "passed" : "not passed";
switch (grade) {
    case "A":
      console.log("Excellent work!");
      break;
  
    case "B":
      console.log("Good job! You passed.");
      break;
  
    case "F":
      console.log("Unfortunately, you did not pass.");
      break;
  
    default:
      console.log("Invalid grade.");
      break;
  }
console.log("Score:", score);
console.log("Grade:", grade);
console.log("Result:", result);
