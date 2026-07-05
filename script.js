const taskInput=document.getElementById("taskInput");
const addBtn=document.getElementById("addBtn");
const taskList=document.getElementById("taskList");
const total=document.getElementById("total");
const completed=document.getElementById("completed");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

function save(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function render(){

taskList.innerHTML="";

let completedCount=0;

tasks.forEach((task,index)=>{

if(task.done) completedCount++;

const li=document.createElement("li");

li.innerHTML=`
<span class="${task.done?'completed':''}">${task.text}</span>

<div class="actions">
<button class="complete" onclick="toggleTask(${index})">✓</button>
<button class="delete" onclick="deleteTask(${index})">🗑</button>
</div>
`;

taskList.appendChild(li);

});

total.innerText=tasks.length;
completed.innerText=completedCount;

save();

}

addBtn.onclick=function(){

if(taskInput.value.trim()=="") return;

tasks.push({
text:taskInput.value,
done:false
});

taskInput.value="";

render();

}

function toggleTask(index){

tasks[index].done=!tasks[index].done;

render();

}

function deleteTask(index){

tasks.splice(index,1);

render();

}

render();