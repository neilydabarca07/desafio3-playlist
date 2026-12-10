# Desafio 3 · Playlist de música ★★

**Grupo:** Neily, Alsácia e Hilcar

**Desafio escolhido:** Desafio 3 · Playlist de música (lista ligada)

## Como executar

```bash
npm install
node playlist.js
```

## Extras feitos
- Lista duplamente ligada: cada nó tem `anterior` e `proxima`, e há a opção 5. Música anterior
  (no início volta à última).

## Caixas e setas

Desenho do caderno (antes e depois de remover a Song B):

<img src="desenho.jpg" alt="Desenho das caixas e setas da playlist, antes e depois de remover a Song B" width="450">

O mesmo desenho em texto:

```
cabeca                atual
  │                     │
  ▼                     ▼
┌────────┐ proxima ┌────────┐ proxima ┌────────┐
│ Song A │ ──────► │ Song B │ ──────► │ Song C │ ──► null
│        │ ◄────── │        │ ◄────── │        │
└────────┘ anterior└────────┘ anterior└────────┘
```
Remover Song B: `A.proxima = C` e `C.anterior = A`.
Ao guardar, a lista passa a um array de `{ titulo, artista }` em `playlist.json`, porque o JSON
não guarda setas (com `anterior` até daria erro de estrutura circular).
