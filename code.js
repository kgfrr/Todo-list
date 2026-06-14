let tasks = [];
function addTask(){
    let task = document.getElementById('taskInput').value;
    
    if(task != ''){
        tasks.push(task);
        showTasks();
        document.getElementById("taskInput").value = "";
    }
}
function showTasks(){
    let output = '';
    for(let i=0;i< tasks.length; i=i+1){
        output = output + tasks[i] + '   <button onclick="completeTask(' + i + ')">complete</button> ' + '<button onclick="deleteTask(' + i + ')">delete</button>' + '<br>' + '<br>'
    }
    document.getElementById("tasks").innerHTML = output;
}
function deleteTask(index){
    tasks.splice(index, 1);
    showTasks();
}