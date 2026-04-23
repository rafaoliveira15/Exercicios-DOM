function mostrarNomes(){

    const nomes = ["Rafaela", "Paolla", "Radael", "Rafael", "Elisa"];
    const lista = document.getElementById("lista");
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < nomes.length; i++){
        const item = document.createElement("li");
        item.textContent = nomes[i];
        fragment.appendChild(item);
    }
    lista.appendChild(fragment);
}