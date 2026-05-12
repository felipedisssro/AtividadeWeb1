function adicionarLink() {

    const descricao = document.getElementById("descricao").value;

    const link = document.getElementById("link").value;

    const li = document.createElement("li");

    const a = document.createElement("a");

    a.textContent = descricao;

    a.href = link;

    li.append(a);

    const lista = document.getElementById("lista");

    lista.append(li);

}