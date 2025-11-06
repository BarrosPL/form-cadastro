const nome = document.getElementById("nome");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const area = document.getElementById("area");
const tabela = document.querySelector("#tabelaCandidatos tbody");

let candidatos = JSON.parse(localStorage.getItem("candidatos")) || [];

function renderizarTabela() {
  tabela.innerHTML = "";
  candidatos.forEach((c, i) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${c.nome}</td>
      <td>${c.email}</td>
      <td>${c.telefone}</td>
      <td>${c.area}</td>
      <td>${c.data}</td>
      <td class="actions">
        <button onclick="editarCandidato(${i})">Editar</button>
        <button class="delete" onclick="excluirCandidato(${i})">Excluir</button>
      </td>
    `;
    tabela.appendChild(linha);
  });
}

function salvarCandidato() {
  if (!nome.value || !email.value) {
    alert("Preencha pelo menos o nome e o e-mail!");
    return;
  }

  const novoCandidato = {
    nome: nome.value,
    email: email.value,
    telefone: telefone.value,
    area: area.value,
    data: new Date().toLocaleDateString("pt-BR")
  };

  candidatos.push(novoCandidato);
  localStorage.setItem("candidatos", JSON.stringify(candidatos));

  nome.value = "";
  email.value = "";
  telefone.value = "";
  area.value = "";

  renderizarTabela();
}

function editarCandidato(index) {
  const c = candidatos[index];
  nome.value = c.nome;
  email.value = c.email;
  telefone.value = c.telefone;
  area.value = c.area;

  excluirCandidato(index);
}

function excluirCandidato(index) {
  candidatos.splice(index, 1);
  localStorage.setItem("candidatos", JSON.stringify(candidatos));
  renderizarTabela();
}

function limparTudo() {
  if (confirm("Deseja realmente apagar todos os registros?")) {
    candidatos = [];
    localStorage.removeItem("candidatos");
    renderizarTabela();
  }
}

document.getElementById("saveBtn").addEventListener("click", salvarCandidato);
document.getElementById("clearBtn").addEventListener("click", limparTudo);

renderizarTabela();
