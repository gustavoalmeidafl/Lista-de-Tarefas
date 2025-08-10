const overlay = document.getElementById("overlay");
const criarTarefa = document.getElementById("criarTarefa");
const lista = document.getElementById("lista");
const busca = document.getElementById("busca");

function abrirModal() {
    overlay.classList.add("active");
    criarTarefa.classList.add("active");
}   

function fecharModal() {
    overlay.classList.remove("active");
    criarTarefa.classList.remove("active");
}

function buscarTarefas() {
    fetch("http://localhost:3000/tarefas")
        .then(res => res.json())
        .then(res => {
            inserirTarefas(res);
        });
}

function inserirTarefas(listaDeTarefas) {
    lista.innerHTML = ""; // limpa antes

    listaDeTarefas.forEach(tarefa => {
        const li = document.createElement("li");

        const h5 = document.createElement("h5");
        h5.textContent = tarefa.titulo;

        const btnDel = document.createElement("box-icon");
        btnDel.setAttribute("type", "solid");
        btnDel.setAttribute("name", "trash-alt");
        btnDel.setAttribute("size", "sm");
        btnDel.style.cursor = "pointer";

        btnDel.addEventListener("click", () => deletarTarefa(tarefa.id));

        const divIcon = document.createElement("div");
        divIcon.appendChild(btnDel);

        h5.appendChild(divIcon);

        const p = document.createElement("p");
        p.textContent = tarefa.descricao;

        li.appendChild(h5);
        li.appendChild(p);

        lista.appendChild(li);
    });
}

function novaTarefa(event) {
    event.preventDefault();
    let tarefa = {
        titulo: titulo.value.trim(),
        descricao: descricao.value.trim(),
    };

    if (!tarefa.titulo || !tarefa.descricao) {
        alert("Preencha todos os campos!");
        return;
    }

    fetch("http://localhost:3000/tarefas", {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(tarefa)
    })
    .then(res => res.json())
    .then(() => {
        fecharModal();
        buscarTarefas();
        document.querySelector("#criarTarefa form").reset();
    });
}

function deletarTarefa(id) {
    fetch(`http://localhost:3000/tarefas/${id}`, {
        method: "DELETE"
    })
    .then(res => {
        if (!res.ok) {
            throw new Error(`Erro ao excluir: ${res.status}`);
        }
        buscarTarefas();
    })
    .catch(err => console.error(err));
}

function pesquisarTarefa() {
    let lis = document.querySelectorAll("ul li");
    lis.forEach(li => {
        if (!li.children[0].innerText.toLowerCase().includes(busca.value.toLowerCase())) {
            li.classList.add('oculto');
        } else {
            li.classList.remove('oculto');
        }
    });
}

buscarTarefas();
