function criarLista() {
  const lista = document.getElementById("lista");
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 5; i++){
    const item = document.createElement("li");
    item.textContent = "item" + (i + 1);
    fragment.appendChild(item);
  }
  lista.appendChild(fragment);
}

