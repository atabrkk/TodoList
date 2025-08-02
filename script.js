let taskId = null
let taskIdCounter = 0

document.getElementById("todoForm").addEventListener("submit",
    function (e){
    e.preventDefault()
    if (taskId !== null)
    {
        editTaskPost()
    } else
    {
        addTask()
    }
})

function addTask(){
    const taskInput = document.getElementById('taskInput').value
    const dueDate = document.getElementById('dueDate').value

    const taskItem = document.createElement('li')
    taskItem.className = 'list-group-item todo-item'
    taskItem.setAttribute("task-id", `${taskIdCounter}`)

    taskItem.innerHTML =
        `
                <div>
                    <span class="task-title">${taskInput}</span>
                    <br>
                    <small class="text-muted task-dueDate">Bitiş Tarihi: ${dueDate}</small>
                </div>
                <div>
                    <button id="completed-btn" class="btn btn-success btn-sm" onclick="completedTask(this)">Tamamla</button>
                    <button id="edited-btn" class="btn btn-warning btn-sm" onclick="editTaskGet(this)">Düzenle</button>
                    <button id="deleted-btn" class="btn btn-danger btn-sm" onclick="deleteTask(this)">Sil</button>
                </div>
        `
    document.getElementById('todoList').appendChild(taskItem)
    document.getElementById('todoForm').reset()
    taskIdCounter++
}

function completedTask(button){
    const taskItem = button.closest(".todo-item")
    const taskTitle = taskItem.querySelector(".task-title")
    const taskDueDate = taskItem.querySelector(".task-dueDate")

    taskTitle.classList.toggle("line-through")
    taskDueDate.classList.toggle("line-through")

    const completeBtn = taskItem.querySelector("button.btn-success")
    const editBtn = taskItem.querySelector("button.btn-warning")

    if (completeBtn)
        completeBtn.style.display = "none"

    if (editBtn)
        editBtn.style.display = "none"
}

function editTaskGet(button){

    const submitBtn = document.getElementById("taskSubmitBtn")
    submitBtn.textContent = "Görev Düzenle"
    submitBtn.classList.remove("btn-success")
    submitBtn.classList.add("btn-warning")


    const taskItem = button.closest(".todo-item")
    const taskTitle = taskItem.querySelector(".task-title").textContent
    const taskDueDate = taskItem.querySelector(".task-dueDate").textContent

    const taskDueDateTrim = taskDueDate.replace("Bitiş Tarihi:", "").trim()

    taskId = taskItem.getAttribute("task-id")

    document.getElementById("taskInput").value = taskTitle
    document.getElementById("dueDate").value = taskDueDateTrim
}

function editTaskPost() {
    const newTitle = document.getElementById("taskInput").value
    const newDate = document.getElementById("dueDate").value

    const allTasks = document.querySelectorAll(".todo-item")

    for (const task of allTasks)
    {
        if (task.getAttribute("task-id") === taskId)
        {
            task.querySelector(".task-title").textContent = newTitle
            task.querySelector(".task-dueDate").textContent = `Bitiş Tarihi: ${newDate}`
            break
        }
    }

    taskId = null
    document.getElementById("todoForm").reset()

    const submitBtn = document.getElementById("taskSubmitBtn")
    submitBtn.textContent = "Görev Ekle"
    submitBtn.classList.remove("btn-warning")
    submitBtn.classList.add("btn-success")
}

function deleteTask(button){
    const taskItem = button.closest('.todo-item')
    taskItem.remove()
}