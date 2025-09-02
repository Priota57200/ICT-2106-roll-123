
document.getElementById("eventBtn").addEventListener("click", () => {
  document.getElementById("eventOutput").innerText = "Event Triggered!";
});

function showPrompt() {
  let name = prompt("Enter value");
  if (name) alert("Hello, " + name + "!");
}
