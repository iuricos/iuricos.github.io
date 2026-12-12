---
title: Como escrever um post (exemplo)
date: 2026-12-12
lang: pt
category: Guia
summary: Este é um rascunho de exemplo. Ele só aparece quando você roda o site no seu computador e mostra como usar texto, títulos e fotos.
cover: ./exemplo.svg
coverAlt: Ilustração de um drone visto de cima
draft: true
---

Cada post é uma **pasta** dentro de `src/content/blog/`. Dentro dela ficam o arquivo `index.md` (o texto) e as fotos do post.

## Colocando fotos no meio do texto

Basta salvar a foto na pasta do post e escrever:

![Ilustração de um drone visto de cima](./exemplo.svg)

O texto entre colchetes é a descrição da foto (para acessibilidade). O site redimensiona e otimiza as fotos sozinho.

## O cabeçalho do post

As linhas entre os `---` no topo do arquivo dizem o título, a data, o idioma (`pt`, `en` ou `fr`), a categoria, o resumo e a foto de capa. Enquanto `draft: true` estiver lá, o post **não é publicado**.

> Uma citação aparece assim, em destaque.

Quando terminar, apague esta pasta de exemplo ou deixe-a como rascunho.
