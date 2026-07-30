/*
=========================================
 MotionForge AI
 Arquivo: queue.js
 Versão: 1.0.0-beta.7
=========================================
*/

const taskQueue = [];

/* ===============================
   ADICIONAR TAREFA
================================ */

/*function addTask(task){

    task.id = Date.now();

    task.status = "waiting";

    taskQueue.push(task);

    return task;

}*/
/*function addTask(task){

    task.id=Date.now();

    task.status="waiting";

    taskQueue.push(task);

    updateQueuePanel();

    return task;

}*/
function addTask(task){

    task.id = Date.now();

    task.status = "waiting";

    taskQueue.push(task);

    updateQueuePanel();

    monitor.queue = taskQueue.length;

    updateMonitor();

    return task;

}

/* ===============================
   OBTER FILA
================================ */

function getQueue(){

    return taskQueue;

}

/* ===============================
   REMOVER PRIMEIRA TAREFA
================================ */

/*function nextTask(){

    if(taskQueue.length===0){

        return null;

    }

    return taskQueue.shift();

}*/
function nextTask(){

    if(taskQueue.length===0){

        return null;

    }

    const task = taskQueue.shift();

    updateQueuePanel();

    monitor.queue = taskQueue.length;

    monitor.completed++;

    updateMonitor();

    return task;

}

function updateQueuePanel(){

    const count=document.getElementById("queueCount");

    const status=document.getElementById("queueStatus");

    count.textContent=taskQueue.length;

    if(taskQueue.length===0){

        status.textContent="Aguardando";

    }else{

        status.textContent="Processando";

    }

}