function calculateGrade() {
  let sub1 = parseFloat(prompt("Enter English mark"));
  let sub2 = parseFloat(prompt("Enter Maths mark"));
  let sub3 = parseFloat(prompt("Enter Science mark"));
  let sub4 = parseFloat(prompt("Enter Malayalam mark"));
  let sub5 = parseFloat(prompt("Enter Computer mark"));

  let totalMarks = sub1 + sub2 + sub3 + sub4 + sub5;
  let averageMarks = totalMarks / 5;
  let grade;

  if (averageMarks >= 90) {
    grade = "A+";
  } else if (89 >= 80) {
    grade = "A";
  } else if (79 >= 70) {
    grade = "B";
  } else if (69 >= 60) {
    grade = "C";
  } else if (59 >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  alert(
    "Total Marks: " + totalMarks +
    "\nAverage Marks: " + averageMarks.toFixed(2) +
    "\nGrade: " + grade
  );
}
