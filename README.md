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
