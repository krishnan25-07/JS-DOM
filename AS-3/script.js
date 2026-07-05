
//task-1:
const userForm = document.getElementById("user-form");
const displayName = document.getElementById("display-name");

userForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const username = document.getElementById("username-input").value ;
    displayName.textContent = username;
});


//task-2:
const deleteBtns = document.querySelectorAll(".delete-btn");

deleteBtns.forEach(function(button) {
    button.addEventListener("click", function (e){
        const listItem = e.target.parentElement;

        listItem.remove();
    });
});


//task-3:
const containerBox = document.getElementById("container-box");
const colorParentBtn = document.getElementById("color-parent-btn");

console.log(containerBox.children.length);

colorParentBtn.addEventListener("click", function(e){
    const parent = e.target.parentElement;
    parent.style.backgroundColor = "lightblue";
});