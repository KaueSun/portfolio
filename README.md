# portfolio

Portfólio pessoal de Kaue Oliveira, com paisagens dos Alpes suíços ao fundo e
painéis de vidro flutuantes inspirados na Central de Controle do iPhone.

## estrutura

- Apresentação: cartão com a foto no centro, atrás do nome, painel de atalhos à esquerda (contatos, atividade no GitHub, currículo, luz, neve, foco e habilidades) e player de projetos à direita.
- Sobre mim: foto interativa, objetivos profissionais e áreas de atuação.
- Projetos: OliSnack API em destaque e estante em forma de chalé suíço com 11 livros. Cada livro abre uma ficha com imagem, data do último commit registrado, tecnologias e links.
- Estudos de caso: páginas estáticas dos três projetos principais, com problema,
  solução, arquitetura, decisões, limites e possíveis evoluções.
- Habilidades: frontend, backend, dados/infraestrutura, IA/automação, ferramentas
  e fundamentos, com links para os projetos em que cada tecnologia é aplicada.
- Experiência: formação, projetos em desenvolvimento e temas de estudo.
- Certificados: cursos concluídos, carga horária e links de validação da instituição.
- Currículo: PDF de uma página com dados da formação e projetos do portfólio.
- Contato: e-mail, LinkedIn, WhatsApp e GitHub.

## projetos do GitHub

Seleção estática baseada nos READMEs e nas linguagens dos repositórios públicos.
O site não depende de requisições à API do GitHub para exibir os projetos.

- [EEVEE](https://github.com/KaueSun/Eevee-assistant): assistente de voz para Windows com OpenAI, memória por perfil, biblioteca local e Google Agenda opcional.
- [OliSnack API](https://github.com/KaueSun/OliSnack-API): API de pratos brasileiros com FastAPI e PostgreSQL.
- [Viral Cuts Bot](https://github.com/KaueSun/Viral-bot): cortes de vídeo, transcrição, legendas e organização Kanban.
- [KTalk](https://github.com/KaueSun/KTalk---Legendas-em-tempo-real): legendas ao vivo e tradução local no Windows.
- [Graph Wars](https://github.com/KaueSun/graph-wars): plataforma de estudo e jogo de Teoria dos Grafos.
- [CalmaMente](https://github.com/Guilhermegg-06/Project-Unima-2): projeto desenvolvido em equipe.
- [Sistema de estoque](https://github.com/KaueSun/sistema-de-estoque): protótipo CRUD com simulação de cargos no front-end.
- [NutriSearch](https://github.com/KaueSun/Sistema-de-Consulta-de-Calorias): consulta nutricional com a API USDA.
- [Dashboard de comunicação](https://github.com/KaueSun/dashboard-comunicacao-interna): protótipo MVC com JSONPlaceholder.
- [Conselheiro Socrático](https://github.com/KaueSun/Api-gemini): aplicação de terminal com Node.js e Google Gemini.

Os cards usam ilustrações abstratas.
Os detalhes foram conferidos nos READMEs públicos em 25/09/2026. As páginas
separam capacidades atuais de possibilidades de evolução, sem prometer prazos.
Para atualizar a seleção, edite `index.html` e a página correspondente em
`projects/`, conferindo o README do respectivo projeto.

## tecnologias

- HTML5
- CSS3
- JavaScript (sem dependências de runtime)
- Google Fonts

## arquivos

```text
portfolio/
├── index.html
├── README.md
├── projects/
│   ├── eevee/index.html
│   ├── olisnack/index.html
│   └── viral-cuts/index.html
├── api/contributions.mjs
├── scripts/build_resume.py
└── assets/
    ├── css/
    │   ├── main.css
    │   ├── showcase.css
    │   ├── portfolio.css
    │   ├── project-shelf.css
    │   └── alps.css
    ├── docs/kaue-oliveira-curriculo.pdf
    ├── js/
    │   ├── main.js
    │   ├── projects.js
    │   ├── effects.js
    │   ├── guide.js
    │   └── alps.js
    ├── images/
    │   ├── profile-cutout.webp
    │   ├── profile.jpg
    │   ├── alps/
    │   └── projects/
    └── icons/
        └── favicon.svg
```

- `index.html`: conteúdo e estrutura do site.
- `assets/css/main.css`: estilos e responsividade.
- `assets/css/showcase.css`: estilos base dos projetos, estudos de caso, habilidades,
  guia e refinamentos responsivos da apresentação.
- `assets/css/portfolio.css`: cores do tema, navegação inferior e fundo dos estudos de caso.
- `assets/css/project-shelf.css`: chalé de madeira com neve, livros e fichas dos projetos.
- `assets/css/alps.css`: paisagens, painéis flutuantes, player, neve e suas versões para celular.
- `assets/js/main.js`: navegação ativa, retrato interativo, controle de movimento e cópia de e-mail.
- `assets/js/projects.js`: seleção e abertura dos livros da estante.
- `assets/js/effects.js`: botões magnéticos e iluminação dos cards.
- `assets/js/guide.js`: guia opcional com perguntas e respostas prontas, em um
  diálogo nativo acessível. Não executa IA, não usa microfone e não envia dados.
- `assets/js/alps.js`: troca de paisagem por seção, neve, controles de luz e neve, gráfico de atividade no GitHub, painel Foco e player de projetos.
- `api/contributions.mjs`: função da Vercel que lê o calendário público de contribuições do GitHub, sem token, com cache de uma hora. Fora da Vercel, o painel continua como link para o perfil.
- `assets/docs/certificado-secomp-2026.pdf`: certificado da SECOMP exibido em Certificados.
- `assets/images/alps/`: paisagens e peças do chalé. Autoria e licenças em `assets/images/alps/CREDITOS.md`.
- `assets/images/profile-cutout.webp`: retrato exibido no cartão da abertura e em Sobre mim, com fundo transparente.
- `assets/images/profile.jpg`: foto anterior.
- `assets/icons/favicon.svg`: ícone do site.
- Ícones de interface e logos: [Bootstrap Icons v1.13.1](https://icons.getbootstrap.com/),
  sob licença MIT preservada em `assets/icons/LICENSE-bootstrap-icons.txt`.
  Os símbolos SVG ficam embutidos em cada página e funcionam sem CDN, fontes
  de ícones ou JavaScript. Os textos dos links continuam acessíveis; os SVGs
  decorativos usam `aria-hidden`.

## executar localmente

Abra `index.html` no navegador ou use `python -m http.server 8000` e acesse
`http://localhost:8000`. O botão de copiar e-mail aparece quando a API de área
de transferência está disponível em um contexto seguro (HTTPS ou localhost).

## interações e acessibilidade

- Uma navegação com indicação da seção atual, no cabeçalho do desktop e na barra inferior do celular.
- Estante com seleção ao passar o mouse, ou deslizar o dedo, abertura com um clique (no celular, um segundo toque ou "Abrir projeto") e navegação por teclado. A lista de projetos fica acessível sem JavaScript.
- A paisagem muda a cada seção: Oeschinensee, Lauterbrunnen, Grindelwald, Amsteg e Matterhorn.
- Painéis flutuantes que acompanham o mouse, controles de luz e neve que respondem a arrastar e ao teclado, e player que passa pelos projetos da estante.
- Movimento em camadas da foto seguindo o mouse no desktop e reagindo ao toque no celular, com suporte a `prefers-reduced-motion`.
- Controle para pausar e retomar efeitos; movimento reduzido do sistema tem prioridade.
- Conteúdo e navegação disponíveis mesmo sem JavaScript.
- Fontes locais de fallback caso o Google Fonts esteja indisponível.
- Links diretos para o repositório deste portfólio, GitHub e contatos existentes.
- O guia fica no rodapé da página inicial e pode ser aberto nos estudos de caso.
- Páginas próprias usam caminhos relativos e diretórios com `index.html`, sem
  exigir roteador JavaScript ou regras especiais de reescrita.

## currículo

O link `Baixar currículo` da seção Experiência aponta para um PDF em `assets/docs/`. Seu conteúdo
usa apenas os dados já presentes no portfólio e nos projetos; instituição,
previsão de formatura e experiência profissional não foram presumidas.

Para atualizá-lo, edite `scripts/build_resume.py`, instale `reportlab` no ambiente
Python de desenvolvimento e execute `python scripts/build_resume.py`. O site
publicado continua estático e não precisa de Python. Confira a renderização do
PDF após editar e mantenha formação e tecnologias sincronizadas com o site.

## validação da atualização

- Home e três páginas de projeto verificadas em 320, 360, 390, 620, 768, 1024 e
  1440 px, sem rolagem horizontal.
- Navegação em desktop e celular, estante, guia, PDF e movimento por mouse e toque.
- Conteúdo e navegação também conferidos com JavaScript desativado.
- PDF de uma página renderizado e inspecionado visualmente.

## referências de animação

- [OriginKit — Blob Text Reveal](https://www.originkit.dev/components/blob-text-reveal): inspiração para entrada gradual de texto com desfoque.
- [Skiper UI — Text roll navigation](https://skiper-ui.com/v1/skiper58): referência de interação e cuidado com a navegação.
- [React Bits](https://reactbits.dev/get-started/index): referências de Spotlight Card, Magnet, Tilted Card e Particles.
- [Three.js — exemplos](https://threejs.org/examples/): referência visual de partículas e composição em profundidade.

As referências orientaram a direção visual; nenhum componente pago ou código de
demo foi copiado. A implementação é própria, com CSS, Canvas 2D, projeção em
perspectiva, IntersectionObserver e requestAnimationFrame. Não requer React ou
Three.js para executar e mantém a estrutura estática original do projeto.

link: portfolio-dem3.vercel.app

