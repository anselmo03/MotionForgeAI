/*
=========================================
 MotionForge AI
 Arquivo: summary.js
 Versão: 1.0.0-beta.23
=========================================
*/

/* =====================================
   ATUALIZAR RESUMO
===================================== */

function updateSummary(){

    const project = getProject();

    document.getElementById("summaryProfile").textContent =
        project.title;

    document.getElementById("summaryRatio").textContent =
        project.ratio;

    document.getElementById("summaryResolution").textContent =
        project.resolution;

    document.getElementById("summaryDuration").textContent =
        project.duration + " s";

    document.getElementById("summaryFps").textContent =
        project.fps;

    let quality = "Alta";

    if(project.quality === "medium"){

        quality = "Média";

    }

    if(project.quality === "low"){

        quality = "Baixa";

    }

    document.getElementById("summaryQuality").textContent =
        quality;

}