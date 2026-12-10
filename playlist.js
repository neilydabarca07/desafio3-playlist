// Desafio 3 · Playlist de música (lista ligada) — com o extra da lista duplamente ligada
const fs = require("fs");
const prompt = require("prompt-sync")();

let cabeca = null; // primeira música
let atual = null;  // música a tocar

function adicionar(titulo, artista) {
  const nova = { titulo, artista, anterior: null, proxima: null };
  if (cabeca === null) {
    cabeca = nova;
    atual = nova;
    return;
  }
  let no = cabeca;
  while (no.proxima !== null) no = no.proxima; // anda até à última
  no.proxima = nova;                            // seta da última → nova
  nova.anterior = no;                           // seta da nova → última (extra)
}

function ultima() {
  let no = cabeca;
  while (no !== null && no.proxima !== null) no = no.proxima;
  return no;
}

function opcaoAdicionar() {
  const titulo = prompt("Título: ").trim();
  const artista = prompt("Artista: ").trim();
  if (titulo === "" || artista === "") {
    console.log("O título e o artista não podem ficar vazios.");
    return;
  }
  adicionar(titulo, artista);
  console.log(`Adicionada: ${titulo} - ${artista}`);
}

function remover() {
  const titulo = prompt("Título a remover: ").trim().toLowerCase();
  let no = cabeca;
  while (no !== null && no.titulo.toLowerCase() !== titulo) no = no.proxima;
  if (no === null) {
    console.log("Essa música não está na playlist.");
    return;
  }

  if (no.anterior === null) cabeca = no.proxima;      // era a primeira: muda a cabeça
  else no.anterior.proxima = no.proxima;              // a anterior salta por cima dela
  if (no.proxima !== null) no.proxima.anterior = no.anterior;

  if (atual === no) atual = no.proxima !== null ? no.proxima : cabeca;
  console.log(`Removida: ${no.titulo} - ${no.artista}`);
}

function mostrar() {
  if (cabeca === null) {
    console.log("A playlist está vazia.");
    return;
  }
  let no = cabeca;
  let n = 1;
  while (no !== null) {
    const marca = no === atual ? "  ◀ a tocar" : "";
    console.log(`${n}. ${no.titulo} - ${no.artista}${marca}`);
    no = no.proxima;
    n++;
  }
}

function tocarSeguinte() {
  if (atual === null) {
    console.log("A playlist está vazia.");
    return;
  }
  atual = atual.proxima !== null ? atual.proxima : cabeca; // no fim volta ao início
  console.log(`A tocar: ${atual.titulo} - ${atual.artista}`);
}

function musicaAnterior() {
  if (atual === null) {
    console.log("A playlist está vazia.");
    return;
  }
  atual = atual.anterior !== null ? atual.anterior : ultima(); // no início vai para a última
  console.log(`A tocar: ${atual.titulo} - ${atual.artista}`);
}

// O JSON não guarda setas (e com "anterior" as setas até andam em círculo),
// por isso passa-se primeiro para um array normal.
function guardar() {
  const lista = [];
  let no = cabeca;
  while (no !== null) {
    lista.push({ titulo: no.titulo, artista: no.artista });
    no = no.proxima;
  }
  fs.writeFileSync("playlist.json", JSON.stringify(lista, null, 2));
  console.log(`Playlist guardada (${lista.length} músicas).`);
}

function carregar() {
  if (!fs.existsSync("playlist.json")) return;
  const lista = JSON.parse(fs.readFileSync("playlist.json", "utf8"));
  for (const m of lista) adicionar(m.titulo, m.artista);
}

carregar();

let opcao = "";
while (opcao !== "0") {
  console.log("\n1. Adicionar · 2. Remover · 3. Mostrar · 4. Tocar seguinte · 5. Música anterior · 0. Guardar e sair");
  opcao = prompt("Opção: ");
  if (opcao === null) break;

  if (opcao === "1") opcaoAdicionar();
  else if (opcao === "2") remover();
  else if (opcao === "3") mostrar();
  else if (opcao === "4") tocarSeguinte();
  else if (opcao === "5") musicaAnterior();
  else if (opcao !== "0") console.log("Opção inválida.");
}
guardar();
