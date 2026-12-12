// @ts-check
import { defineConfig } from 'astro/config';

// Endereço do site. Para um site de usuário do GitHub (seu-usuario.github.io)
// deixe BASE_PATH = '/'. Para um repositório comum, use '/nome-do-repositorio'.
const SITE_URL = process.env.SITE_URL ?? 'https://seu-usuario.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
