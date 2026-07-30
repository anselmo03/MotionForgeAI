async function loadHistory() {

    alert("Entrou em loadHistory");

    const response = await fetch(API_BASE_URL + "/history");

    alert("Resposta recebida");

    const history = await response.json();

    alert("Quantidade: " + history.length);

    return history;

}

async function openHistory() {

    alert("1");

    const history = await loadHistory();

    alert("2");

    alert(JSON.stringify(history));

    showHistory(history);

}