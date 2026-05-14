const form = document.getElementById("gut-form");

form.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("name").value;

  const pattern = document.getElementById("pattern").value;

  console.log("New Gut Feedback Submission");

  console.log("Name:", name);

  console.log("Pattern:", pattern);

});