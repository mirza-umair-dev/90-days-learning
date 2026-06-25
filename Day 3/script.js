const input = document.getElementById("input");
const list = document.getElementById("list");



const savedTasks = localStorage.getItem('Todos');
let Tasks = savedTasks ? JSON.parse(savedTasks): [
  { id: 1, Task: "Do the Homework", completed: false, createdAt: 2434657 },
  { id: 2, Task: "Create Figma Ui", completed: true, createdAt: 2435257 },
];
showStats = () => {
    totalTask = document.getElementById('total');
    completedTask = document.getElementById('completed');
    pendingTask = document.getElementById('pending');
    let total = Tasks.length;
    let pending;
    let completed =0;
    Tasks.filter(item => {
        if (item.completed) {
            completed +=1
        }
    }
      )

      pending = total - completed;
      totalTask.innerText = `Total Tasks : ${total}`;
      completedTask.innerText = `Completed Tasks : ${completed}`;
      pendingTask.innerText = `Pending Tasks : ${pending}`;
}
const addTask = (e) => {
    e.preventDefault();
    let taskId;
    if(!Tasks){
        taskId = 1;
    }
    taskId = Tasks.slice(-1)[0].id;
    Tasks.push({id:taskId+1,Task:input.value,completed:false,createdAt:Date.now()});
    saveTodo();
    showTasks();
    input.value='';
}


const ToggleTask = (id) => {
    Task = Tasks.filter(item =>
        item.id == id
    )
    check = Task[0].completed;
   Task[0].completed = !(Task[0].completed);
   
   saveTodo();
   showTasks();
}
const showTasks = () => {
    const listItems = Tasks.map(item => 
    `<li onclick ='ToggleTask(${item.id})'> <input type="checkbox" id="toggle" > ${item.Task} <div id='liDiv'><button class='deleteBtn' onclick='deleteTask(${item.id})'>
    Delete </button> <button class='editBtn' onclick='editTask(${item.id})'>Edit </button></div></li>`
    
)

list.innerHTML = listItems.join('');
showStats();
}

showTasks();
const saveTodo = () => {
    localStorage.setItem('Todos',JSON.stringify(Tasks));
}


const deleteTask = (id) => {
    Tasks = Tasks.filter(item => item.id !==id);
    saveTodo();
    showTasks();
}

const editTask = (id) => {
   Task = Tasks.filter(item =>
        item.id == id
    )
    input.value = Task[0].Task;
    taskId =Task[0].id;
    deleteTask(taskId);
    }


showStats();