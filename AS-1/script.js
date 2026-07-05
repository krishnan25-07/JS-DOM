
//task-1:
const heading = document.getElementById("main-heading");
const text = document.getElementById("sub-text");
const elements = document.querySelectorAll("#color-list li");

console.log(heading.textContent);
console.log(text.textContent);
console.log(elements.length);

//task-2:
const para1 = document.getElementById("message");
const para2 = document.getElementById("info");

para1.innerText = "Hello from JavaScript!";
para2.innerText = "This information has been updated.";

//task-3:
const heading2 = document.getElementById("color-box");
const para3 = document.getElementById("highlight");
const para4 = document.getElementById("text-size");

heading2.style.color = "blue";
para3.style.backgroundColor = "yellow";
para4.style.fontSize = "24px";
para4.style.color = "red";