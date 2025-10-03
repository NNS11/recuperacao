import { db } from './../js/firebaseConfig.js';
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

function getInput() {
  return {
    nome: document.getElementById("nome"),
    consulta: document.getElementById("consulta"),
    data: document.getElementById("data"),
    hora: document.getElementById("hora")
  }
}

function getValores({ nome, consulta, data, hora }) {
  return {
    nome: nome.value.trim(),
    consulta: consulta.value.trim(),
    data: data.value,
    hora: hora.value
  }
}

document.getElementById("btnEnviar").addEventListener("click", async function () {
  const inputs = getInput();
  const dados = getValores(inputs);

  if (!dados.nome || !dados.consulta || !dados.data || !dados.hora) {
    alert("Preencha todos os campos antes de cadastrar.");
    return;
  }

  try {
    const ref = await addDoc(collection(db, "consultas"), dados);
    console.log("Consulta cadastrada com ID:", ref.id);
    alert("Consulta cadastrada com sucesso!");
  } catch (e) {
    console.error("Erro:", e);
    alert("Erro ao cadastrar consulta. Tente novamente.");
  }
});