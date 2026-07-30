function showHistory(history){

    const modal = document.getElementById("historyModal");
    const list = document.getElementById("historyList");

    list.innerHTML = "";

    history.forEach(item=>{

        list.innerHTML += `
        <div class="history-item">

            <b>🖼 ${item.image}</b><br>

            🎬 ${item.video}<br>

            ✅ ${item.status}<br><br>

            <button onclick="playVideo('${item.video}')">
                ▶ Assistir
            </button>

        </div>
        `;

    });

    modal.style.display = "flex";

}

function closeHistory(){

    document.getElementById("historyModal").style.display = "none";

}

function playVideo(video){

    const url = API_BASE_URL + "/results/" + video;

    window.open(url, "_blank");

}