/*
=========================================
 MotionForge AI
 Arquivo: upload.js
 Versão: 1.0.0-beta
=========================================
*/

/* =====================================
   CONFIGURAÇÕES
===================================== */

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

/* =====================================
   ELEMENTOS
===================================== */

const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");

/* =====================================
   ESTADO
===================================== */

let selectedImage = null;

/* =====================================
   ABRIR GALERIA
===================================== */

function openGallery() {

    imageInput.click();

}

/* =====================================
   VALIDAR IMAGEM
===================================== */

function validateImage(file) {

    if (!file) {
        return false;
    }

    if (!file.type.startsWith("image/")) {

        alert("Selecione um arquivo de imagem.");

        return false;

    }

    if (file.size > MAX_FILE_SIZE) {

        alert("A imagem deve ter no máximo 10 MB.");

        return false;

    }

    return true;

}

/* =====================================
   MOSTRAR PRÉVIA
===================================== */

/*function previewImage(file) {

    const reader = new FileReader();

    reader.onload = function (event) {

        preview.src = event.target.result;

        preview.style.display = "block";

    };

    reader.readAsDataURL(file);

}*/
function previewImage(file){

    const reader = new FileReader();

    reader.onload = function(event){

        preview.src = event.target.result;

        preview.style.display = "block";
        
        const summaryImage = document.getElementById("summaryImage");

if(summaryImage){

    const image = new Image();

    image.onload = function(){

        const sizeMB = (file.size / 1024 / 1024).toFixed(2);

        summaryImage.innerHTML =
            file.name +
            "<br>" +
            sizeMB + " MB" +
            "<br>" +
            image.width + " × " + image.height;

    };

    image.src = event.target.result;

}
        
     /*   const summaryImage = document.getElementById("summaryImage");

if(summaryImage){

    summaryImage.textContent = "✅ Selecionada";

}*/

    };

    reader.readAsDataURL(file);

}

/* =====================================
   ALTERAÇÃO DA IMAGEM
===================================== */

imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (!validateImage(file)) {

        imageInput.value = "";

        return;

    }

    selectedImage = file;

    previewImage(file);

});

/* =====================================
   GETTER
===================================== */

function getSelectedImage() {

    return selectedImage;

}
function getImageFile(){

    return document.getElementById("imageInput").files[0];

}