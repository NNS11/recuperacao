import { db } from './../js/firebaseConfig.js';
import { getDocs, collection, doc, deleteDoc, setDoc, getDoc } 
from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const listaDiv = document.getElementById("listar-consultas");
let edicao = null;

async function buscarConsultas() {
  const dadosBanco = await getDocs(collection(db, "consultas"));
  const consultas = [];
  for (const docu of dadosBanco.docs) {
    consultas.push({ id: docu.id, ...docu.data() });
  }
  return consultas;
}

function renderizarConsultas(consultas) {
  listaDiv.innerHTML = "";

  if (consultas.length === 0) {
    listaDiv.innerHTML = "<p>Nenhuma consulta cadastrada.</p>";
    return;
  }

  for (let c of consultas) {
    const div = document.createElement("div");
    div.classList.add("consulta-item");
    div.innerHTML = `
      <strong>Nome:</strong> ${c.nome} <br>
      <strong>Consulta:</strong> ${c.consulta} <br>
      <strong>Data:</strong> ${c.data} <br>
      <strong>Horário:</strong> ${c.hora} <br>
      <button class="btn-Excluir" data-id="${c.id}">Excluir</button>
      <button class="btn-Editar" data-id="${c.id}">Editar</button>
    `;
    listaDiv.appendChild(div);
  }

  listaDiv.addEventListener("click", lidarClique);
}

async function lidarClique(e) {
  const btnExcluir = e.target.closest(".btn-Excluir");
  if (btnExcluir) {
    const certeza = confirm("Tem certeza que deseja excluir?");
    if (!certeza) return alert("Exclusão cancelada.");

    const id = btnExcluir.dataset.id;
    await deleteDoc(doc(db, "consultas", id));
    alert("Consulta excluída com sucesso!");
    carregarLista();
    return;
  }

  const btnEditar = e.target.closest(".btn-Editar");
  if (btnEditar) {
    const id = btnEditar.dataset.id;
    const consulta = await getDoc(doc(db, "consultas", id));
    if (!consulta.exists()) return alert("Consulta não encontrada.");

    edicao = {
      nome: document.getElementById("editar-nome"),
      consulta: document.getElementById("editar-consulta"),
      data: document.getElementById("editar-data"),
      hora: document.getElementById("editar-hora"),
      id: document.getElementById("editar-id"),
      form: document.getElementById("formulario-edicao")
    };

    const dados = consulta.data();
    edicao.nome.value = dados.nome;
    edicao.consulta.value = dados.consulta;
    edicao.data.value = dados.data;
    edicao.hora.value = dados.hora;
    edicao.id.value = consulta.id;

    edicao.form.style.display = "block";
  }
}

document.getElementById("btnSalvarEdicao").addEventListener("click", async () => {
  const id = edicao.id.value;
  const novoDados = {
    nome: edicao.nome.value.trim(),
    consulta: edicao.consulta.value.trim(),
    data: edicao.data.value,
    hora: edicao.hora.value
  };
  if (!novoDados.nome || !novoDados.consulta || !novoDados.data || !novoDados.hora) {
    return alert("Preencha todos os campos.");
  }

  await setDoc(doc(db, "consultas", id), novoDados);
  alert("Consulta atualizada com sucesso!");
  edicao.form.style.display = "none";
  carregarLista();
});

document.getElementById("btnCancelarEdicao").addEventListener("click", () => {
  edicao.form.style.display = "none";
});

async function carregarLista() {
  listaDiv.innerHTML = "<p>Carregando consultas...</p>";
  try {
    const consultas = await buscarConsultas();
    renderizarConsultas(consultas);
  } catch (err) {
    listaDiv.innerHTML = "<p>Erro ao carregar consultas.</p>";
    console.error(err);
  }
}

document.addEventListener("DOMContentLoaded", carregarLista);