/*
=========================================
 MotionForge AI
 Arquivo: app.js
 Versão: 1.0.0-beta
=========================================
*/

/* =====================================
   ELEMENTOS
===================================== */
alert("APP.JS CARREGADO");

const imageButton = document.getElementById("imageBtn");
const generateButton = document.getElementById("generateBtn");
const historyButton = document.getElementById("historyBtn");
const settingsButton = document.getElementById("settingsBtn");


/* =====================================
   MODO DO APLICATIVO
===================================== */

function updateAppMode() {

    const mode = document.getElementById("appMode");

    if (APP_MODE === "mock") {

        mode.textContent = "🟡 Modo: Simulação";

    } else {

        mode.textContent = "🟢 Modo: Servidor";

    }

}
/* =====================================
   INICIAR APP
===================================== */

async function initializeApp(){
  updateAppMode();
  updateQueuePanel();
  updateMonitor();
  updateSummary();
  
    showToast("MotionForge AI iniciado.","success");

    initializeEvents();

    await checkServer();

}

/* =====================================
   EVENTOS
===================================== */

function initializeEvents(){

    imageButton.addEventListener("click", openGallery);

    generateButton.addEventListener("click", generateAnimation);

    historyButton.addEventListener("click", function(){

    alert("Botão Histórico funcionando!");

    openHistory();

});

    settingsButton.addEventListener("click", openSettings);

    // Duração

    const duration = document.getElementById("durationSelect");

    if(duration){

        duration.addEventListener("change", function(){

            setDuration(this.value);

        });

    }

    // Cartões de destino

    const cards = document.querySelectorAll(".destination-card");

    cards.forEach(card => {

        card.addEventListener("click", function(){

            cards.forEach(c => c.classList.remove("active"));

            this.classList.add("active");

            selectDestination(this);

        });

    });

}

/* =====================================
   BOTÕES
===================================== */

/*async function */
async function generateAnimation(){

    const image = getSelectedImage();

    if(!image){

        showToast("Escolha uma imagem primeiro.","warning");

        return;

    }

    generateButton.disabled = true;
    generateButton.textContent = "⏳ Enviando...";

    const imageFile = getImageFile();

    const result = await uploadImage(imageFile);

    if(!result){

        showToast("Falha ao enviar a imagem.","error");

        generateButton.disabled = false;
        generateButton.textContent = "▶ Gerar animação";

        return;

    }

    console.log("ID da tarefa:", result.task.id);

    showToast("Processando imagem...","info");

    const task = await waitTask(result.task.id);

    console.log(task);

    showToast("Animação concluída!","success");

    generateButton.disabled = false;
    generateButton.textContent = "▶ Gerar animação";

}
async function openHistory(){

    alert("App.js");

    try{

        const response = await fetch(API_BASE_URL + "/history");

        alert("Fetch OK");

        const history = await response.json();

        alert(JSON.stringify(history));

        showHistory(history);

    }catch(error){

        alert(error);

        console.log(error);

    }

}
/*async function openHistory(){

    const history = await loadHistory();

    if(history.length===0){

        showToast(
            "Nenhum vídeo encontrado.",
            "warning"
        );

        return;

    }

    showHistory(history);

}*/

function openSettings(){

    showToast("Configurações ainda não implementadas.","info");

}

/* =====================================
   START
===================================== */

document.addEventListener("DOMContentLoaded",initializeApp);