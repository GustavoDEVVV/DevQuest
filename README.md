# DevQuest

RPG de aprendizado em programação, em pixel art. Você cria um personagem, explora um mundo 3D com 8 regiões, completa missões e enfrenta chefes respondendo perguntas de **HTML, CSS, JavaScript, Git, Python e Java**.

Feito com **HTML, CSS e JavaScript puro** (sem build), pronto para hospedar no Vercel.

## Funcionalidades

- Home (landing page) com criador de personagem: nome de um lado e estilo do outro (menino ou menina, 3 tons de pele, 4 cabelos e 4 cores de casaco)
- Mundo em 3D (three.js): arraste para girar, use a roda ou a pinça para dar zoom e **clique no planeta para o personagem andar até lá**
- 8 regiões desbloqueadas em ordem, cada uma com 3 missões e um chefe diferente por atividade (24 chefes animados)
- Batalha em pixel art: acertar tira vida do chefe, errar tira a sua, e no final aparecem os erros com explicação
- Personagem animado: parado, andando, correndo e pulando
- XP, níveis, classes, streak, missões diárias, baú, conquistas e equipamentos
- Biblioteca de cursos com cadastro de novos recursos
- Menu hambúrguer com perfil, nível, streak, tempo de jornada e configurações
- Progresso salvo no navegador (`localStorage`)

## Estrutura do projeto

```
devquest/
├── index.html           home (landing page) em HTML puro + áreas onde o JS desenha o resto
├── vercel.json
├── package.json
├── assents/
│   ├── cenarios/        cenário da batalha
│   ├── chefes/          24 chefes: miniatura e folha de animação de cada um
│   ├── home/            cena, ícones e regiões da home
│   ├── icones/          ícones em pixel art
│   ├── icons/           favicon
│   ├── itens/           equipamentos
│   ├── medalhas/        conquistas
│   └── personagens/     folhas de sprite do personagem (base, pele, roupa e cabelo)
└── static/
    ├── css/             cada arquivo cuida de uma parte do site
    │   ├── base.css            cores, tipografia, botões, cartões e formulários
    │   ├── home.css            ------ home ------
    │   ├── mapa.css            ------ parte do mapa (mundo 3d, botões e pinos) ------
    │   ├── menu-mapa.css       ------ configurações do mapa (menu hambúrguer) ------
    │   ├── regiao.css          ------ página da região e janela da missão ------
    │   ├── personagem.css      ------ personagem: sprite, ficha e equipamentos ------
    │   ├── conquistas.css      ------ aba de conquistas ------
    │   ├── biblioteca.css      ------ biblioteca de cursos ------
    │   ├── batalha.css         ------ batalha contra o chefe ------
    │   └── responsividade.css  celular e menos movimento
    └── js/
        ├── utilitarios.js   atalhos ($, esc, day)
        ├── servicos.js      salvar e carregar o progresso
        ├── assets.js        caminhos das imagens e ícones
        ├── dados.js         cursos, regiões, missões, conquistas e perguntas
        ├── progresso.js     xp, nível, streak e conquistas
        ├── personagem.js    personagem, criador e mascote
        ├── mundo3d.js       globo 3d, pinos das missões e clique para andar
        ├── batalha.js       batalha contra o chefe
        ├── telas.js         mapa, região, missão, biblioteca e perfil
        └── script.js        eventos e início do site
```

A ordem dos scripts no `index.html` importa, porque os arquivos compartilham as mesmas variáveis.

## Fontes

Os títulos, números e descrições usam **Poppins**, para ficar fácil de ler. A fonte pixelada (**Press Start 2P**) fica só nos destaques: o logo e o título da home.

## Rodando no seu computador

Não precisa instalar nada. Abra a pasta no VS Code e use o **Live Server**, ou rode:

```bash
npx serve .
```

Depois acesse o endereço que aparecer no terminal (normalmente `http://localhost:3000`).

## Subindo para o GitHub

```bash
git init
git add .
git commit -m "feat: primeira versão do DevQuest"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/devquest.git
git push -u origin main
```

## Deploy no Vercel

1. Suba o projeto no GitHub (passo acima).
2. No [Vercel](https://vercel.com/new), clique em **Add New → Project** e importe o repositório.
3. Em **Framework Preset** deixe **Other**. Não precisa de *Build Command* nem de *Output Directory*, porque o site é estático.
4. Clique em **Deploy**. A cada `git push` na `main` o Vercel publica uma nova versão.

Pelo terminal também funciona:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # produção
```

O `vercel.json` já configura URLs limpas, cache das imagens e cabeçalhos de segurança básicos.

## Personagens e animações

O personagem é montado em camadas, e cada camada é uma folha de sprite com **5 quadros por linha e 4 linhas** (56x96 pixels cada quadro):

| linha | animação | onde aparece |
| --- | --- | --- |
| 0 | parado | menu, perfil e batalha |
| 1 | andando | mundo 3d e tela inicial |
| 2 | correndo | ataque na batalha (quando você acerta) |
| 3 | pulando | vitória na batalha (o primeiro quadro é o de levar dano) |

As camadas são `base.png` (contorno, calça, botas e olhos), `pele-N.png`, `roupa-N.png`, `cabelo-N.png` e, só para a menina, `cabelo-tras-N.png`. Todas têm o mesmo tamanho e se encaixam uma sobre a outra. O tamanho dos quadros e os caminhos ficam em `static/js/assets.js` (`SPR`), e a animação em `static/css/style.css` (`.sp`).

## Chefes e animações

Cada chefe tem uma folha de sprite com **4 colunas e 3 linhas** (96x96 pixels cada quadro): linha 0 parado (4 quadros), linha 1 ataque (4 quadros) e linha 2 dano (2 quadros). Os arquivos ficam em `assents/chefes/` como `regiao-tier-folha.png` (por exemplo `css-3-folha.png`) e a miniatura é `css-3.png`. A animação está em `static/css/batalha.css` (`.boss`).

## Banco de dados e login (próximo passo)

Hoje o progresso fica no `localStorage`, dentro de `static/js/servicos.js` (métodos `get`, `set` e `reset`). Para usar Supabase ou PostgreSQL, troque só esse arquivo mantendo os mesmos métodos, e o resto do projeto continua igual.

## Observações

- O three.js, o Pixelify Sans e o Press Start 2P vêm de CDN (cdnjs e Google Fonts). É preciso internet para carregar.
- Os links dos cursos levam para as páginas oficiais de cada plataforma. Confira certificado e carga horária no site de cada curso.
- Todas as imagens foram feitas em pixel art para este projeto.

## Licença

MIT. Veja o arquivo `LICENSE`.
