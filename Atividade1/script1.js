function adicionarOpcao() {

    let descricao = document.getElementById("descricao").value;
    let valor = document.getElementById("valor").value;

    let option = document.createElement("option");

    option.text = descricao;
    option.value = valor;

    document.getElementById("combo").append(option);

}
