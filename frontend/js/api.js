/*
=========================================
 MotionForge AI
 Arquivo: api.js
 Versão: 1.0.0-beta.27
=========================================
*/

const API_URL = API_BASE_URL;

async function checkServer(){

    try{

        const response = await fetch(API_URL + "/health");

        if(!response.ok){

            throw new Error();

        }

        const data = await response.json();

        document.getElementById("serverStatus").textContent =
            "Online 🟢";

        document.getElementById("monitorServer").textContent =
            data.server;
            
            const status = document.getElementById("summaryServer");

      if(status){

    status.textContent = "🟢 Online";

}

        showToast(
            "Servidor conectado com sucesso.",
            "success"
        );

        return true;

    }catch(error){

        document.getElementById("serverStatus").textContent =
            "Offline 🔴";
            
            const status = document.getElementById("summaryServer");

       if(status){

    status.textContent = "🔴 Offline";

}

        document.getElementById("monitorServer").textContent =
            "offline";

        showToast(
            "Servidor indisponível.",
            "warning"
        );

        return false;

    }

}
async function uploadImage(imageFile){

    const formData = new FormData();

    formData.append("file", imageFile);

    try{
      
     showToast(
    "Enviando imagem para o servidor...",
    "info"
);
        const response = await fetch(API_URL + "/upload",{

            method:"POST",

            body:formData

        });

        const data = await response.json();
        
        showToast(
    "Tarefa criada com sucesso.",
    "success"
);

        console.log(data);

        return data;

    }catch(error){

        showToast("Erro ao enviar imagem.","error");

        return null;

    }

}
async function getTask(taskId){

    try{

        const response = await fetch(
            API_URL + "/task/" + taskId
        );

        if(!response.ok){

            throw new Error();

        }

        return await response.json();

    }catch(error){

        console.log(error);

        return null;

    }

}
async function waitTask(taskId){

    while(true){

        const task = await getTask(taskId);

        if(!task){

            return null;

        }

        console.log("Status:", task.status);

        if(task.status === "completed"){

            return task;

        }

        await new Promise(resolve => setTimeout(resolve, 2000));

    }

}
async function getTasks(){

    try{

        const response = await fetch(API_URL + "/tasks");

        if(!response.ok){

            throw new Error();

        }

        return await response.json();

    }catch(error){

        console.log(error);

        return [];

    }

}
async function getTask(taskId){

    try{

        const response = await fetch(API_URL + "/task/" + taskId);

        if(!response.ok){

            throw new Error();

        }

        return await response.json();

    }catch(error){

        console.log(error);

        return null;

    }

}
async function waitTask(taskId){

    while(true){

        const task = await getTask(taskId);

        if(task){

            console.log("Status:", task.status);

            if(task.status === "completed"){

                return task;

            }

        }

        await new Promise(resolve => setTimeout(resolve,1000));

    }

}