/*
=========================================
 MotionForge AI
 Arquivo: monitor.js
 Versão: 1.0.0-beta.9
=========================================
*/

const monitor = {

    mode: APP_MODE,

    server: "Offline",

    ai: "LivePortrait",

    queue: 0,

    completed: 0

};

function updateMonitor(){

    document.getElementById("monitorMode").textContent =

        monitor.mode === "mock"
        ? "🟡 Simulação"
        : "🟢 Servidor";

    document.getElementById("monitorServer").textContent =

        monitor.server;

    document.getElementById("monitorAI").textContent =

        monitor.ai;

    document.getElementById("monitorQueue").textContent =

        monitor.queue;

    document.getElementById("monitorCompleted").textContent =

        monitor.completed;

}