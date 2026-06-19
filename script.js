function adicionarTarefa() {
    const input = document.getElementById("tarefa");
    const lista = document.getElementById("lista");

    if (input.value.trim() === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const item = document.createElement("li");
    item.textContent = input.value;

    lista.appendChild(item);

    input.value = "";
}