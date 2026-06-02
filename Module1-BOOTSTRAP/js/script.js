console.log("Bootstrap Project Loaded");

function showMessage() {
  alert("Welcome to Bootstrap 5 Project!");
}

function changeText() {
  document.getElementById("demo").innerText = "Text Changed Successfully!";
}
function toggleContent() {
  let box = document.getElementById("box");

  if (box.style.display === "none") {
    box.style.display = "block";
  } else {
    box.style.display = "none";
  }
}

function validateForm() {
  let name = document.getElementById("name").value;

  if (name === "") {
    alert("Name cannot be empty!");
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}