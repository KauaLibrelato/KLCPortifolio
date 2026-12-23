# KLC · Kauã Librelato

Portfólio de engenharia de software com meus projetos, experiência profissional e formação acadêmica.

[![Acessar portfólio](https://img.shields.io/badge/KLC-Acessar%20portf%C3%B3lio-FF821F?style=for-the-badge&labelColor=061D3B)](https://klc-dev.klcdevv.workers.dev/)

[Projetos](https://klc-dev.klcdevv.workers.dev/#projetos) · [Experiência](https://klc-dev.klcdevv.workers.dev/#trajetoria) · [Formação](https://klc-dev.klcdevv.workers.dev/#formacao) · [Contato](https://klc-dev.klcdevv.workers.dev/#contato)

## Como o site funciona

O Next.js gera a home e as páginas de projeto em HTML estático com React e TypeScript. O Cloudflare Workers serve os arquivos. A navegação e o retrato usam componentes de cliente, e as animações em CSS respeitam a preferência por movimento reduzido.

## Requisitos

- Node.js 20.9.0 ou superior. O projeto foi configurado com Node.js 24.
- npm incluído com o Node.js.

## Rodar localmente

Na raiz do repositório, execute

```bash
npm ci
npm run dev
```

Abra `http://localhost:3000`. Para encerrar o servidor, use `Ctrl+C` no terminal.

## Verificações disponíveis

```bash
npm run lint
npm run typecheck
npm run build
```

`npm start` serve a pasta `out/` em http://127.0.0.1:4173 após o build. Essa prévia local usa Python 3. O desenvolvimento e o deploy precisam apenas de Node e npm.

## Qualidade e fluxo de alterações

- `develop` concentra alterações em desenvolvimento. Use pull requests para revisar e integrar à `main`, que continua como branch de produção.
- O workflow **Quality checks** roda nos pushes para essas branches e nos pull requests. Instala as dependências com `npm ci`, executa o build com lint e testes, verifica TypeScript e salva a pasta `out/` como artefato por sete dias.
- O workflow **Site health** roda às segundas-feiras, às 11h23 UTC, e pode ser executado manualmente na aba Actions. Confere o sitemap, URLs, âncoras, arquivos, metadados básicos e erros 404. Links externos que bloqueiam requisições automatizadas aparecem para revisão manual.
- O mesmo workflow roda `npm audit` e falha se algum pacote tiver vulnerabilidade alta ou crítica conhecida.
- O mesmo workflow realiza auditorias Lighthouse em perfil mobile na home, na versão em inglês, na página de links e em PicPay Empresas. As pontuações aparecem no resumo da execução e os relatórios JSON ficam disponíveis por 30 dias.
- O comando `node scripts/check-production.mjs` executa as verificações de produção localmente.
- A pasta estática do artefato pode ser extraída e servida localmente com `python3 -m http.server 4173 --bind 127.0.0.1 --directory out`. A Cloudflare está configurada para publicar a branch `develop` em [preview](https://develop-klc-dev.klcdevv.workers.dev/). O bloco `previews` do `wrangler.jsonc` habilita o comando `npx wrangler preview`.

O build da Cloudflare roda o lint no pré-build e os testes no pós-build. O TypeScript também é verificado durante a compilação do Next.js. Os checks do GitHub permitem revisar alterações e relatórios antes da integração. As métricas Lighthouse são medições de laboratório.

## Cloudflare Workers

O projeto `klc-dev` usa Workers com arquivos estáticos. O `wrangler.jsonc` aponta para a exportação em `out/` e configura a página 404. A publicação dispensa o adaptador OpenNext.

| Campo | Valor |
| --- | --- |
| Branch de produção | `main` |
| Diretório raiz | Deixar em branco |
| Comando de build | `npm run build` |
| Comando de deploy | `npx wrangler deploy` |
| Variáveis de ambiente | Nenhuma |

O arquivo `.nvmrc` seleciona o Node 24. A Cloudflare gera a pasta `out/` a cada build. Essa pasta fica fora do Git. Com os deploys automáticos ativados, cada push na branch de produção atualiza o site.

As páginas são exportadas como HTML estático, com um `index.html` por rota. O site não usa o serviço de otimização de imagens do Next.js. Para novas capas, exporte imagens otimizadas antes de adicioná-las a `public/`, preferencialmente em WebP. Cada foto usada em capa precisa de uma versão menor com o final `-menor.webp`: 720 px de largura nas telas web e 400 px nos celulares. Fotos que já são menores que isso dispensam a cópia. O teste falha se faltar alguma.

## Idiomas e navegação

O português fica em `/`, `/links/` e `/projetos/[slug]/`. O inglês fica em `/en/`, `/en/links/` e `/en/projects/[slug]/`. O seletor de idioma preserva o projeto. Na home, `#project-jugasa` abre a categoria certa e posiciona o foco no projeto.

Mantenha as traduções em `app/english.ts` alinhadas ao conteúdo de `app/content.ts`. As duas versões compartilham dados, links e ordem. A capa social em inglês fica em `public/klc-social-en.png`.

O Next.js usa dois layouts raiz e o recurso experimental `globalNotFound` para a 404 padrão. O pós-build roda `scripts/finish-build.mjs`, que copia a página de erro em inglês para `out/en/404.html` e grava em cada página a política de segurança com os scripts permitidos. Depois executa `npm test`. Para usar um serviço externo novo, libere o endereço nesse arquivo. Os testes verificam os links internos, o sitemap, os idiomas, a sequência de projetos e as páginas de erro. Ao mudar a sequência profissional, revise a lista esperada em `tests/portfolio.test.mjs`.

## Editar o conteúdo

Em `app/content.ts`, edite o perfil, os contatos, a trajetória e as listas de projetos. Use um slug único por projeto. O estado controla o que aparece no site.

- `draft` mantém o registro fora da listagem e das rotas. A aba Pessoais fica oculta enquanto todos os itens forem rascunhos.
- `listed` mostra apenas o nome, sem link de detalhe.
- `published` inclui o projeto na lista e gera `/projetos/[slug]`. Preencha apenas campos confirmados. Para uma imagem autorizada, informe o caminho público, o texto alternativo e as dimensões.

Rascunhos também fazem parte do código-fonte. Mantenha dados internos fora do repositório. As fontes de referência são o [LinkedIn](https://br.linkedin.com/in/kaua-librelato-da-costa) e o [GitHub](https://github.com/KauaLibrelato). Refaça o build local após editar os dados se estiver usando `npm start`.

As fotos aparecem na linha “Fotos”, logo depois do contexto. O campo `image` define a primeira e a lista `gallery` acrescenta as demais. Cada item usa `src`, `alt`, `width`, `height` e, se necessário, `altEn`, `caption` ou `store`. O campo `site` mostra um link para o projeto no ar. A página mostra uma capa e o botão “Ver fotos”. Os dois abrem um carrossel flutuante sobre a página desfocada. As imagens carregam apenas quando ele é aberto. Use somente imagens reais autorizadas. A navegação separa projetos profissionais e pessoais. Em cada categoria, “Anterior” aponta para o item abaixo na lista e “Próximo” para o item acima. Nas extremidades, só aparece a direção disponível.

## Estrutura

- `app/seo.ts` centraliza o endereço de produção, as prévias de compartilhamento e os dados públicos do perfil. Atualize `siteUrl` ao trocar de domínio. A capa de 1200 × 630 está em `public/klc-social.png`.
- `app/sitemap.ts` inclui as homes, páginas de links e projetos publicados nos dois idiomas. `app/robots.ts` aponta para esse mapa.
- `scripts/finish-build.mjs` grava a política de segurança de cada página depois do build.
- `public/_headers` define as regras de cache e os cabeçalhos de segurança dos arquivos estáticos no Workers.
- `app/document.tsx` define o layout raiz e os metadados gerais.
- `app/globals.css` declara variáveis visuais da KLC, fontes locais e estilos de base.
- `app/home.tsx` monta a apresentação, a vitrine de projetos, a experiência profissional e a formação acadêmica. Em `app/content.ts`, cada grupo profissional define as tecnologias comuns, que podem ser substituídas por projeto.
- `app/project.tsx` gera os detalhes e os metadados por projeto.
- `app/cover.tsx` monta a capa dos projetos com `image` e `gallery`. O campo `tone` escolhe a cor de fundo do cartão na home.
- `app/open-photos.tsx` faz a capa da página de projeto abrir o carrossel.
- `app/photos.tsx` mostra o botão “Ver fotos” e o carrossel.
- `app/closing.tsx` mostra o convite final da home.
- `app/shared.tsx` reúne cabeçalho, Bit e rodapé. `app/navigation.tsx` controla o menu.
- `app/page.module.css` define os layouts responsivos e os movimentos opcionais.
- `public/brand/` contém os ativos de marca copiados para o site.
- `public/fonts/` contém as fontes WOFF2 da identidade e a licença.

## Identidade KLC

As variáveis CSS estão em `app/globals.css`. A paleta base é marinho `#061D3B`, marfim `#FAF4E8` e laranja `#FF821F`, com as cores de apoio aprovadas. Geist Sans, Geist Mono e Geist Pixel Square são carregadas dos arquivos locais em `public/fonts/`.

Os arquivos originais permanecem nas pastas da identidade visual. O site contém cópias dos ativos necessários para sua própria estrutura.
