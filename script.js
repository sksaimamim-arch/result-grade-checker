// Class 4: Function - button e click korle ei function ti cholbe
function checkResult() {
  // Class 1: Variable - input box theke name ar marks neya
  let studentName = document.getElementById("studentName").value.trim();
  let marksText = document.getElementById("marksInput").value;
  let resultBox = document.getElementById("resultBox");

  // Jodi name na dey, tahole default ekta nam rakhbo
  if (studentName === "") {
    studentName = "Student";
  }

  // Class 3: if...else - check kora user valid number diyeche kina
  if (marksText === "") {
    resultBox.className = "result-box error";
    resultBox.innerText = "Please enter your marks first!";
    return;
  }

  let marks = Number(marksText);

  if (marks < 0 || marks > 100) {
    resultBox.className = "result-box error";
    resultBox.innerText = "Marks must be between 0 and 100.";
    return;
  }

  // Class 2 & 3: Grade check kora ar text jora lagano
  let grade = "";
  let status = "";

  if (marks >= 80) {
    grade = "A+";
    status = "Passed";
  } else if (marks >= 70) {
    grade = "A";
    status = "Passed";
  } else if (marks >= 60) {
    grade = "A-";
    status = "Passed";
  } else if (marks >= 50) {
    grade = "B";
    status = "Passed";
  } else if (marks >= 40) {
    grade = "C";
    status = "Passed";
  } else if (marks >= 33) {
    grade = "D";
    status = "Passed";
  } else {
    grade = "F";
    status = "Failed";
  }

  // Result box er color set kora (pass hole green, fail hole red)
  if (status === "Passed") {
    resultBox.className = "result-box pass";
  } else {
    resultBox.className = "result-box fail";
  }

  // Final output screen e dekhano
  resultBox.innerText =
    "Hello " + studentName + "! You " + status + ".\nMarks: " + marks + " | Grade: " + grade;
}
