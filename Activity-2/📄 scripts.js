// ===============================
// Part F: Age Checker Application
// ===============================
function checkAge() {
  let ageInput = document.getElementById("ageInput").value;
  let resultDiv = document.getElementById("result");

  // Debugging log
  console.log("User entered:", ageInput);

  // Clear old result
  resultDiv.className = "";
  resultDiv.textContent = "";

  // Convert input to number
  let age = Number(ageInput);

  if (isNaN(age)) {
    resultDiv.textContent = "Invalid age - please enter a number";
    resultDiv.classList.add("invalid");
    console.log("Result: Invalid input (not a number)");
  } else if (age < 0 || age > 150) {
    resultDiv.textContent = "Invalid age - please enter a realistic age";
    resultDiv.classList.add("invalid");
    console.log("Result: Invalid input (unrealistic age)");
  } else if (age < 18) {
    resultDiv.textContent = "You are a minor";
    resultDiv.classList.add("minor");
    console.log("Result: Minor");
  } else {
    resultDiv.textContent = "You are an adult";
    resultDiv.classList.add("adult");
    console.log("Result: Adult");
  }
}
