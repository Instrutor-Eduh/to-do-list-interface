import api from "./api.js";
import ui from "./ui.js";

document.addEventListener("DOMContentLoaded", ()=>{
    ui.renderizaTarefas();

    const form = document.getElementById("form");
    form.addEventListener("submit", manipulaForm);
})

async function manipulaForm(event){
    event.preventDefault();

    const id = document.getElementById("form-id").value;
    const titulo = document.getElementById("titulo").value;
    const descricao = document.getElementById("descricao").value;

    try {
        if(id){
            await api.atualizaTarefa({id, titulo, descricao});
        } else {
            await api.criarTarefa({titulo, descricao});
        }
        ui.renderizaTarefas();
        limpaDados();
    } catch (error) {
        alert("Erro na criação das tarefas!");
        throw error;
    }
}

// Função para limpar dados dos campos
function limpaDados(){
    document.getElementById("form-id").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value= "";

    const buttonSubmit = document.querySelector('[type="submit"]');
    buttonSubmit.innerText = "Adicionar";
}