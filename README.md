# Site pessoal

Feito com [Astro](https://astro.build). Os textos das experiências vêm do `banco.toml`
(a pasta de cima, que **não** vai para o GitHub); o resto está em `src/data/site.ts`.

## Rodar no computador

```bash
export PATH=$HOME/miniconda3/envs/site/bin:$PATH   # Node do conda
npm run sync     # copia o banco.toml para src/data/banco.json, sem dados pessoais
npm run dev      # abre em http://localhost:4321
```

Rode `npm run sync` sempre que mudar o `banco.toml`.

## Onde colocar cada coisa

| O quê | Onde | Como ligar |
|---|---|---|
| Foto de perfil | `src/assets/media/perfil.jpg` | já está ligada |
| Fotos (projetos, galeria, hobbies) | `src/assets/media/` | o nome do arquivo em `src/data/site.ts` |
| Logos das equipes | `src/assets/media/logos/<id>.png` | automático (id do banco.toml) |
| Vídeos | `public/media/videos/` | o nome do arquivo em `site.ts` |
| Vídeos do YouTube | — | `youtube: 'ID-do-vídeo'` em `site.ts` |
| Currículos em PDF | `public/cv/` | `curriculo-pt.pdf`, `-en.pdf`, `-fr.pdf` |

Enquanto uma foto não existe, o site mostra (só no seu computador) um quadro com o nome
do arquivo que ele espera. Fotos são redimensionadas e otimizadas sozinhas.

## Ajustes rápidos

| Quero… | Onde mexer |
|---|---|
| Mudar um texto de experiência | `../banco.toml`, depois `npm run sync` (vale para o site **e** para o PDF) |
| Esconder um item só do site | `FORA_DO_SITE` em `scripts/sync_banco.py` (hoje: estágio no PROCON) |
| Atualizar "Agora", "Sobre", projetos, hobbies, interesses | `src/data/site.ts` |
| Trocar o símbolo do topo e o do "Sobre" | `headerMark` em `src/data/site.ts` (`'sunflower'` ou `'spiral'`) |
| Mudar a frase sobre IA no rodapé | `colophon` em `src/data/site.ts` |
| Mudar a cor de destaque | `--accent` no topo de `src/styles/global.css` |

Antes de publicar, rode `npm run build`: se ele terminar com "page(s) built", está tudo certo.

## Escrever um post

Crie uma pasta em `src/content/blog/<nome-do-post>/` com um `index.md` e as fotos ao lado.
Veja `src/content/blog/exemplo-de-post/` — ele é um rascunho (`draft: true`) e nunca é publicado.

## Publicar no GitHub Pages

1. Crie um repositório chamado `seu-usuario.github.io` e envie **o conteúdo desta pasta `site/`**
   (nunca a pasta de cima: o `banco.toml` tem dados pessoais).
2. Em **Settings → Pages**, escolha **Source: GitHub Actions**.
3. Cada push na branch `main` publica o site (`.github/workflows/deploy.yml`).

Se preferir colocar o GitHub em `src/data/site.ts` (`github: 'seu-usuario'`), o link aparece no site.
