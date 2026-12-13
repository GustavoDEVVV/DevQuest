# DevQuest

RPG de aprendizado em programação, em pixel art. Você cria um personagem, explora um mundo 3D com 8 regiões, completa missões e enfrenta chefes respondendo perguntas de **HTML, CSS, JavaScript, Git, Python e Java**.

Feito com **HTML, CSS e JavaScript puro** (sem build), pronto para hospedar no Vercel.

## Funcionalidades

- Landing page com criador de personagem (menino ou menina, pele, cabelo e cor do moletom)
- Mundo em 3D (three.js): arraste para girar, use a roda ou a pinça para dar zoom
- 8 regiões desbloqueadas em ordem, cada uma com 3 missões e um chefe diferente por atividade (24 chefes)
- Batalha em pixel art: acertar tira vida do chefe, errar tira a sua, e no final aparecem os erros com explicação
- XP, níveis, classes, streak, missões diárias, baú, conquistas e equipamentos
- Biblioteca de cursos com cadastro de novos recursos
- Menu hambúrguer com perfil, nível, streak, tempo de jornada e configurações
- Progresso salvo no navegador (`localStorage`)

## Estrutura do projeto

```
devquest/
├── index.html
├── vercel.json
├── package.json
├── assents/
│   ├── cenarios/       cenário da batalha
│   ├── chefes/         24 chefes (3 por região)
│   ├── icones/         ícones em pixel art
│   ├── icons/          favicon
│   ├── itens/          equipamentos
│   ├── medalhas/       conquistas
│   └── personagens/    camadas do personagem (m e f)
└── static/
    ├── css/
    │   ├── style.css
    │   └── responsividade.css
    └── js/
        ├── utilitarios.js   atalhos ($, esc, day)
        ├── servicos.js      salvar e carregar o progresso
        ├── assets.js        caminhos das imagens e ícones
        ├── dados.js         cursos, regiões, missões, conquistas e perguntas
        ├── progresso.js     xp, nível, streak e conquistas
        ├── personagem.js    personagem, criador e mascote
        ├── mundo3d.js       globo 3d e pinos das missões
        ├── batalha.js       batalha contra o chefe
        ├── telas.js         landing, mundo, região, missão, biblioteca e perfil
        └── script.js        eventos e início do site
```

A ordem dos scripts no `index.html` importa, porque os arquivos compartilham as mesmas variáveis.