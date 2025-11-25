const api = {
    async obterLista(){
        try {
            const response = await fetch('http://localhost:3000/tarefas');
            return await response.json();
        } catch (error) {
            alert("Erro ao obter Tarefas!");
            throw error;
        }
    },

    async criarTarefa(tarefa){
        try {
            const response = await fetch('http://localhost:3000/tarefas', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(tarefa)
            })

            return await response.json();
        } catch (error) {
            alert("Erro ao criar nova tarefa!");
            throw error;
        }
    },

    async buscarTarefa(id){
        try {
            const response = await fetch(`http://localhost:3000/tarefas/${id}`);
            return await response.json();
        } catch (error) {
            alert("Erro ao procurar ID de tarefa.");
            throw error;
        }
    },

    async atualizaTarefa(tarefa){
        try {
            const response = await fetch(`http://localhost:3000/tarefas/${tarefa.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(tarefa)
            });
            return await response.json();
        } catch (error) {
            alert("Erro ao atualizar tarefa.");
            throw error;
        }
    },

    async deletaTarefa(id){
        try {
            const response = await fetch(`http://localhost:3000/tarefas/${id}`,{
                method: "DELETE"
            })

            return await response.json();
        } catch (error) {
            alert("Erro ao deletar tarefa.");
            throw error;
        }
    }
}

export default api;