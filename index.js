const formEl = document.querySelector(".form");
const inputEl = document.querySelector(".input");
const listEl = document.querySelector(".list");

let wakeup = JSON.parse(localStorage.getItem("tasks")) 

wakeup.forEach((task) => {
    toDolist(task);
});

    

formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    if (inputEl.value.trim() === "") {
        alert("Please enter a task");
        return;
    }
    toDolist()
});

function toDolist(task) {
    const inputValue = task ? task.name : inputEl.value;
   
    const listItem = document.createElement("li");
    listItem.textContent = inputValue;
    listEl.appendChild(listItem);
    inputEl.value = "";

    const checkBtn = document.createElement("i");
    checkBtn.innerHTML = '<i class="fa-solid fa-arrow-pointer"></i>';   
    listItem.appendChild(checkBtn);
   
    checkBtn.addEventListener("click", () => {
        listItem.classList.toggle("checked");

        updatelocalStorage();

    updatelocalStorage();
    });


    deleteBtn = document.createElement("i");
    deleteBtn.innerHTML = '<i class="fa-regular fa-trash-can"></i>';
    listItem.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", () => {
        
        if (!listItem.classList.contains("checked")) {
            alert("You cannot delete an unchecked item. Please check the item before deleting.");
        } 
        else if
         (listItem.classList.contains("checked")){
           listEl.removeChild(listItem);
        };
        updatelocalStorage();
});

updatelocalStorage();
}


function updatelocalStorage() {
    const listItems = document.querySelectorAll(".list li");
    const tasks = [];

    listItems.forEach((item) => {
        tasks.push({
            name: item.textContent,
            checked: item.classList.contains("checked")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}



