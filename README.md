# Site KLC

Portfólio de Kauã Librelato. O Next.js gera a home e os detalhes dos projetos em HTML estático. A navegação e o retrato usam componentes de cliente. Projetos e experiências usam painéis nativos expansíveis por empresa.

## Requisitos

- Node.js 20.9.0 ou superior. O projeto foi configurado com Node.js 24.
- npm incluído com o Node.js.

## Rodar localmente

Na pasta `Site KLC/`, execute:

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. Para encerrar o servidor, use `Ctrl+C` no terminal.

## Verificações disponíveis

```bash
npm run lint
npm run typecheck
npm run build
```

`npm start` inicia localmente a versão compilada por `npm run build`.

## Editar o conteúdo

Em `app/content.ts`, edite o perfil, os contatos, a trajetória e as listas de projetos. Use um slug único por projeto. O estado controla o que aparece no site.

- `draft` mantém o registro fora da listagem e das rotas. A aba Pessoais permanece vazia enquanto todos os itens forem rascunhos.
- `listed` mostra apenas o nome, sem link de detalhe.
- `published` inclui o projeto na lista e gera `/projetos/[slug]`. Preencha apenas campos confirmados. Para uma imagem autorizada, informe o caminho público, o texto alternativo e as dimensões.

Rascunhos também fazem parte do código-fonte. Mantenha dados internos fora do repositório. As fontes de referência são o [LinkedIn](https://br.linkedin.com/in/kaua-librelato-da-costa) e o [GitHub](https://github.com/KauaLibrelato). Refaça o build local após editar os dados se estiver usando `npm start`.

## Estrutura

- `app/layout.tsx` define o layout raiz e os metadados gerais.
- `app/globals.css` declara variáveis visuais da KLC, fontes locais e estilos de base.
- `app/page.tsx` monta a apresentação, os projetos por empresa, a experiência profissional e a formação acadêmica. Em `app/content.ts`, cada grupo profissional define as tecnologias comuns, que podem ser substituídas por projeto.
- `app/projetos/[slug]/page.tsx` gera os detalhes e os metadados por projeto.
- `app/shared.tsx` reúne cabeçalho, Bit e rodapé. `app/navigation.tsx` controla o menu.
- `app/page.module.css` define os layouts responsivos e os movimentos opcionais.
- `public/brand/` contém os ativos de marca copiados para o site.
- `public/fonts/` contém as fontes WOFF2 da identidade e a licença.

## Identidade KLC

As variáveis CSS estão em `app/globals.css`. A paleta base é marinho `#061D3B`, marfim `#FAF4E8` e laranja `#FF821F`, com as cores de apoio aprovadas. Geist Sans, Geist Mono e Geist Pixel Square são carregadas dos arquivos locais em `public/fonts/`.

Os arquivos originais permanecem nas pastas da identidade visual. O site contém cópias dos ativos necessários para sua própria estrutura.
