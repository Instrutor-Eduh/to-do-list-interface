import api from "./api.js";

const ui = {
    async renderizaTarefas(){
        try {
            const tarefas = await api.obterLista();
            const listaTarefas = document.getElementById("list-tarefas");
            listaTarefas.innerHTML = ""; // Limpa a lista antes de renderizar
            tarefas.forEach(ui.adicionaTarefa); // O item do forEach, passa a ser a função. 
        } catch (error) {

            alert("Erro ao renderizar API.");
            throw error;
        }
    },

adicionaTarefa(tarefa){
    const listaTarefas = document.getElementById("list-tarefas");

    // Criar elemento li
    const li = document.createElement('li');
    li.setAttribute("data-id", tarefa._id);

    // Div para checkbox + textos
    const divContent = document.createElement("div");
    divContent.classList.add("task-content");

    const inputChec = document.createElement('input');
    inputChec.setAttribute('type', "checkbox");

    // Agrupando tipo + descrição dentro de <p>
    const texto = document.createElement("p");
    texto.classList.add("task-text");

    const spanTipo = document.createElement("span");
    spanTipo.classList.add("task-type");
    spanTipo.innerText = tarefa.titulo + ":";

    const spanDescricao = document.createElement("span");
    spanDescricao.innerText = " " + tarefa.descricao;

    texto.append(spanTipo, spanDescricao);

    divContent.append(inputChec, texto);

    // Div de ações (botões)
    const divList = document.createElement("div");
    divList.classList.add("actions");

    const buttonEdit = document.createElement("button");
    buttonEdit.classList.add("btn-action", "btn-edit");
    buttonEdit.innerText = "✎";
    buttonEdit.onclick = () => ui.formEdit(tarefa._id)

    const buttonDelete = document.createElement("button");
    buttonDelete.classList.add("btn-action", "btn-delete");
    buttonDelete.innerText = "🗑";
    buttonDelete.onclick = async () => {
        try {
           await api.deletaTarefa(tarefa._id);
            ui.renderizaTarefas();
        } catch (error) {
            alert("Tentativa de deletar uma tarefa, falhou.");
        }
        
    }

    divList.append(buttonEdit, buttonDelete);

    // Montar li final
    li.append(divContent, divList);

    listaTarefas.appendChild(li);
},

async formEdit(valorIdTarefa){
        // Agora 'valorIdTarefa' tem o valor do ID da tarefa clicada.

        const tarefa = await api.buscarTarefa(valorIdTarefa);
        // ... o resto do código usa esse ID para buscar os dados corretos na API

        document.getElementById("form-id").value = tarefa._id;
        document.getElementById("titulo").value = tarefa.titulo;
        document.getElementById("descricao").value = tarefa.descricao;
        
        const buttonSubmit = document.querySelector('[type="submit"]');
        buttonSubmit.innerText = "Salvar Edição";
    }

}

export default ui;
    /* 
    <li>
        <input type="checkbox" />
        <span class="task-text">Passear com o cão</span>
        <div class="actions">
          <button class="btn-action btn-edit">✎</button>
          <button class="btn-action btn-delete">🗑</button>
        </div>
    </li>
     */  
 