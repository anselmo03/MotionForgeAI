/*
=========================================
 MotionForge AI
 Arquivo: utils.js
 Versão: 1.0.0-beta
=========================================
*/

/* =====================================
   TOAST
===================================== */

function showToast(message, type = "info") {

    const container = document.getElementById("toastContainer");

    const toast = document.createElement("div");

    toast.className = `toast ${type}`;

    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {

        toast.remove();

    },3000);

}