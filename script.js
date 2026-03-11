let taskList = document.getElementById("taskList")

function addTask(){

let input=document.getElementById("taskInput")
let category=document.getElementById("category").value
let date=document.getElementById("dueDate").value

let text=input.value.trim()

if(text===""){
alert("Enter a task")
return
}

let li=document.createElement("li")
li.draggable=true

let taskInfo=document.createElement("div")
taskInfo.className="task-info"

let span=document.createElement("span")
span.innerText=text

span.onclick=function(){
span.classList.toggle("completed")
saveTasks()
}

let cat=document.createElement("span")
cat.className="category"
cat.innerText="Category: "+category

let due=document.createElement("span")
due.className="date"
due.innerText="Due: "+date

taskInfo.appendChild(span)
taskInfo.appendChild(cat)
taskInfo.appendChild(due)

let buttons=document.createElement("div")
buttons.className="task-buttons"

let edit=document.createElement("button")
edit.innerText="Edit"

edit.onclick=function(){
let newTask=prompt("Edit task",span.innerText)
if(newTask!==null){
span.innerText=newTask
saveTasks()
}
}

let del=document.createElement("button")
del.innerText="Delete"

del.onclick=function(){
li.remove()
updateCount()
saveTasks()
}

buttons.appendChild(edit)
buttons.appendChild(del)

li.appendChild(taskInfo)
li.appendChild(buttons)

taskList.appendChild(li)

input.value=""

updateCount()
saveTasks()

addDragEvents(li)

}

function updateCount(){
let count=document.querySelectorAll("#taskList li").length
document.getElementById("taskCount").innerText=count+" Tasks"
}

document.getElementById("taskInput")
.addEventListener("keypress",function(e){
if(e.key==="Enter"){
addTask()
}
})

function saveTasks(){
localStorage.setItem("tasks",taskList.innerHTML)
}

function loadTasks(){
let tasks=localStorage.getItem("tasks")
if(tasks){
taskList.innerHTML=tasks
}
updateCount()
addDragEventsToAll()
}

document.addEventListener("DOMContentLoaded",loadTasks)

document.getElementById("darkModeToggle")
.onclick=function(){
document.body.classList.toggle("dark")
}

let dragItem=null

function addDragEvents(li){

li.addEventListener("dragstart",function(){
dragItem=li
})

li.addEventListener("dragover",function(e){
e.preventDefault()
})

li.addEventListener("drop",function(){
if(dragItem!==li){
taskList.insertBefore(dragItem,li)
saveTasks()
}
})

}

function addDragEventsToAll(){
let items=document.querySelectorAll("#taskList li")
items.forEach(addDragEvents)
}