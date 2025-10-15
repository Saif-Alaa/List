let task = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks(isReload = false)
{
   let tasks = document.getElementById("taskList");
   let filter = document.getElementById("filter").value;

   tasks.innerHTML = "";
   
   task.forEach((task , index) => {
      if(filter == "completed" && !task.completed) return;
       if (filter === "incompleted" && task.completed) return;

       let div = document.createElement("div");

       div.className = "task d-flex justify-content-between align-items-center border rounded p-2 mb-2";
    if (isReload) div.classList.add("animate");
       div.innerHTML = `
              <div>
                <input type="checkbox" class="form-check-input me-2" ${task.completed ? 'checked' : ''} onchange="toggleComplete(${index})">
                <strong class="${task.completed ? 'text-secondary text-decoration-line-through' : ''}">
      ${task.title}
    </strong>
                <p class="mb-0">${task.description}</p>
            </div>
            <div>
                <button class="btn btn-warning btn-sm me-2" onclick="editTask(${index})"> <i class='bx bx-pencil'></i> Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteTask(${index})"><i class='bx bx-trash'></i> Delete</button>
            </div>
       `;

       tasks.appendChild(div);
   });

}

let editindex = null;

function addTask() {
    let title = document.getElementById("taskTitle").value;
    let btntitle = document.getElementById("taskTitle");

    let description = document.getElementById("taskDesc").value;
    let btndesk = document.getElementById("taskDesc");

    if (title.trim() === "") {
        btntitle.classList.add("vibrate");
        setTimeout(() => { btntitle.classList.remove("vibrate"); }, 3000);
        return;
    }

    if (description.trim() === "") {
        btndesk.classList.add("vibrate");
        setTimeout(() => { btndesk.classList.remove("vibrate"); }, 3000);
        return;
    }

    if (editindex !== null) {
        task[editindex] = { title, description, completed: task[editindex].completed };
        editindex = null;

        let btn = document.getElementById("btntasks");
        btn.className = "btn btn-primary mb-3 w-50";
        btn.textContent = "Add task";

        document.getElementById("btns").innerHTML = `
          <button type="submit" onclick="addTask()" id="btntasks" class="btn btn-primary mb-3 w-50">Add task</button>
        `;
    } else {
        task.push({ title, description, completed: false });
    }

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";

    localStorage.setItem("tasks", JSON.stringify(task));
    displayTasks();
}


function editTask(index) {
    document.getElementById("taskTitle").value = task[index].title;
    document.getElementById("taskDesc").value = task[index].description;
  
    editindex = index;

    let btn = document.getElementById("btntasks");
    btn.className = "btn btn-warning mb-3 w-50";
    btn.textContent = "Edit Task";

    let cancelBtn = document.createElement("button");
    cancelBtn.className = "btn btn-secondary mb-3 w-50 ms-2";
    cancelBtn.textContent = "Cancel";
    cancelBtn.onclick = canceleddit;


    cancelBtn.id = "cancelBtn";
    document.getElementById("btns").appendChild(cancelBtn);
}

function canceleddit() {
    editindex = null;

    let btn = document.getElementById("btntasks");
    btn.className = "btn btn-primary mb-3 w-50";
    btn.textContent = "Add Task";

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";

    let oldCancel = document.getElementById("cancelBtn");
    if (oldCancel) oldCancel.remove();
}



function deleteTask(index)
{
    task.splice(index, 1);
        localStorage.setItem("tasks" , JSON.stringify(task));
displayTasks();
}



function toggleComplete(index)
{
    task[index].completed = !task[index].completed;
    localStorage.setItem("tasks" , JSON.stringify(task));
    displayTasks();

}
window.onload = () => {
  displayTasks(true); 
};

displayTasks();