function addTask() {

  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if(taskText === ""){
    showPopup("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>

    <div class="task-buttons">
      <button class="complete-btn" onclick="completeTask(this)">✓</button>

      <button class="delete-btn" onclick="deleteTask(this)">✕</button>
    </div>
  `;

  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";

  showPopup("Task Added Successfully!");
}

function completeTask(button){
  button.parentElement.parentElement.classList.toggle("completed");
}

function deleteTask(button){
  button.parentElement.parentElement.remove();

  showPopup("Task Deleted!");
}

function showPopup(message){

  const popup = document.createElement("div");

  popup.className = "popup";
  popup.innerText = message;

  document.body.appendChild(popup);

  setTimeout(() => {
    popup.classList.add("show");
  }, 100);

  setTimeout(() => {
    popup.classList.remove("show");

    setTimeout(() => {
      popup.remove();
    }, 300);

  }, 2000);
}