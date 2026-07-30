/*
=========================================
 MotionForge AI
 Arquivo: project.js
 Versão: 1.0.0-beta.21
=========================================
*/

const project = {

    profile: "tiktok",

    title: "TikTok",

    ratio: "9:16",

    resolution: "1080x1920",

    duration: 10,

    fps: 30,

    quality: "high"

};

/* =====================================
   PERFIL
===================================== */

function setProfile(profile){

    project.profile = profile;

}

/* =====================================
   DURAÇÃO
===================================== */

function setDuration(duration){

    project.duration = Number(duration);

    showToast(

        "⏱ Duração: " + duration + " segundos",

        "success"

    );
    updateSummary();

}

/* =====================================
   DESTINO
===================================== */

function selectDestination(card){

    project.profile = card.dataset.profile;

    project.title = card.dataset.title;

    project.ratio = card.dataset.ratio;

    project.resolution = card.dataset.resolution;

    showToast(

        "🎯 " + project.title + " selecionado",

        "success"

    );
    updateSummary();

    console.table(project);

}

/* =====================================
   GET PROJECT
===================================== */

function getProject(){

    return project;

}