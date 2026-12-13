// ===== dados do jogo: cursos, regioes, missoes, conquistas e perguntas das batalhas =====

// cursos de referencia (os links levam para os sites oficiais)
const CO = [
  {
    id: 'cev',
    n: 'Curso em Vídeo',
    p: 'Curso em Vídeo',
    t: 'HTML, CSS, JavaScript, Python, Java, Git',
    lv: 'Iniciante',
    lang: 'Português',
    u: 'https://www.cursoemvideo.com'
  },
  {
    id: 'fb',
    n: 'Fundação Bradesco (EV.G)',
    p: 'Fundação Bradesco',
    t: 'Tecnologia e lógica',
    lv: 'Iniciante',
    lang: 'Português',
    u: 'https://www.ev.org.br'
  },
  {
    id: 'fcc',
    n: 'freeCodeCamp',
    p: 'freeCodeCamp',
    t: 'Web, JavaScript, Python',
    lv: 'Iniciante a intermediário',
    lang: 'Português e inglês',
    u: 'https://www.freecodecamp.org/portuguese/'
  },
  {
    id: 'mdn',
    n: 'MDN Web Docs',
    p: 'Mozilla',
    t: 'HTML, CSS, JavaScript',
    lv: 'Todos os níveis',
    lang: 'Português e inglês',
    u: 'https://developer.mozilla.org/pt-BR/'
  },
  {
    id: 'w3',
    n: 'W3Schools',
    p: 'W3Schools',
    t: 'Web, Python, Java, Git',
    lv: 'Iniciante',
    lang: 'Inglês',
    u: 'https://www.w3schools.com'
  },
  {
    id: 'mooc',
    n: 'Java Programming',
    p: 'MOOC.fi (Univ. de Helsinque)',
    t: 'Java',
    lv: 'Iniciante a intermediário',
    lang: 'Inglês',
    u: 'https://java-programming.mooc.fi'
  },
  {
    id: 'ms',
    n: 'Microsoft Learn',
    p: 'Microsoft',
    t: 'Python, Git, GitHub, APIs',
    lv: 'Variado',
    lang: 'Português e inglês',
    u: 'https://learn.microsoft.com/pt-br/training/'
  },
  {
    id: 'odin',
    n: 'The Odin Project',
    p: 'The Odin Project',
    t: 'Full stack, Git, JavaScript',
    lv: 'Iniciante a intermediário',
    lang: 'Inglês',
    u: 'https://www.theodinproject.com'
  }
];

// regioes do mundo (cada uma vira 3 missoes)
const RG = [
  {
    id: 'vila',
    n: 'Vila dos Iniciantes',
    col: '#76D68B',
    x: 85,
    y: 430,
    c: [ 'cev', 'fb' ],
    tp: [
      'O que é programação',
      'Lógica e algoritmos',
      'Variáveis',
      'Tipos de dados',
      'Condicionais',
      'Laços de repetição',
      'Funções simples',
      'Depuração'
    ],
    ch: 'Escreva em pseudocódigo um algoritmo que leia uma nota e diga se o aluno foi aprovado.',
    boss: 'Escreva um jogo de adivinhação em pseudocódigo com variáveis, condicionais e laço.',
    bn: 'Golem do Algoritmo',
    it: 'Cajado da Lógica',
    tip: 'Escreva os passos em português antes de codar.'
  },
  {
    id: 'html',
    n: 'Floresta HTML',
    col: '#E8743B',
    x: 205,
    y: 300,
    c: [ 'cev', 'mdn', 'fcc' ],
    tp: [
      'Estrutura HTML',
      'Tags',
      'Semântica',
      'Listas e links',
      'Formulários',
      'Acessibilidade',
      'Imagens e mídia',
      'Estruturação de páginas'
    ],
    ch: 'Monte a estrutura de uma página de apresentação pessoal com cabeçalho, seções e rodapé semânticos.',
    boss: 'Construa uma página com formulário de contato acessível (labels, fieldset e atributo alt).',
    bn: 'Treant das Tags',
    it: 'Elmo Semântico',
    tip: 'Use o validador do navegador e as DevTools para inspecionar a estrutura.'
  },
  {
    id: 'css',
    n: 'Reino CSS',
    col: '#3AA0E8',
    x: 335,
    y: 425,
    c: [ 'cev', 'mdn', 'fcc' ],
    tp: [
      'Seletores',
      'Box Model',
      'Cores e tipografia',
      'Flexbox',
      'Grid',
      'Responsividade',
      'Animações',
      'Layouts modernos'
    ],
    ch: 'Reproduza um card de perfil com avatar, nome e botão usando Flexbox.',
    boss: 'Crie uma landing page responsiva com Grid, Flexbox e uma animação.',
    bn: 'Dragão das Margens',
    it: 'Manto Flexível',
    tip: 'Teste a página redimensionando a janela.'
  },
  {
    id: 'js',
    n: 'Deserto JavaScript',
    col: '#FFD166',
    x: 450,
    y: 285,
    c: [ 'mdn', 'fcc', 'odin' ],
    tp: [
      'Variáveis e funções',
      'Arrays',
      'Objetos',
      'DOM',
      'Eventos',
      'ES6+',
      'Promises e Async/Await',
      'Consumo de APIs'
    ],
    ch: 'Crie uma calculadora funcional com as quatro operações.',
    boss: 'Faça um app que consome uma API pública e lista os resultados com busca.',
    bn: 'Esfinge Assíncrona',
    it: 'Botas do Deserto',
    tip: 'Use console.log para acompanhar os valores.'
  },
  {
    id: 'git',
    n: 'Montanhas Git',
    col: '#E85D4A',
    x: 580,
    y: 150,
    c: [ 'ms', 'odin', 'w3' ],
    tp: [
      'O que é versionamento',
      'Git: init e commit',
      'Branches',
      'Merge',
      'GitHub e repositórios remotos',
      'Pull Requests',
      'Resolução de conflitos',
      'Boas mensagens de commit'
    ],
    ch: 'Crie um repositório, faça 3 commits e uma branch com merge.',
    boss: 'Abra um Pull Request no seu repositório e revise-o você mesmo.',
    bn: 'Yeti dos Conflitos',
    it: 'Corda de Escalada',
    tip: 'Use git status e git log a cada passo.'
  },
  {
    id: 'py',
    n: 'Floresta Python',
    col: '#4FA3C7',
    x: 690,
    y: 295,
    c: [ 'cev', 'fcc', 'ms' ],
    tp: [
      'Sintaxe e variáveis',
      'Condicionais',
      'Loops',
      'Funções',
      'Listas',
      'Dicionários',
      'Orientação a objetos',
      'APIs com Flask ou FastAPI'
    ],
    ch: 'Desenvolva um sistema simples de cadastro de pessoas no terminal.',
    boss: 'Crie uma API com Flask ou FastAPI com rotas para listar e criar itens.',
    bn: 'Serpente Indentada',
    it: 'Amuleto Python',
    tip: 'Cuidado com a indentação.'
  },
  {
    id: 'java',
    n: 'Cidade Java',
    col: '#C9602A',
    x: 775,
    y: 425,
    c: [ 'mooc', 'cev', 'w3' ],
    tp: [
      'Fundamentos e tipos',
      'Operadores',
      'Condicionais e loops',
      'Métodos e arrays',
      'Classes e objetos',
      'Encapsulamento e herança',
      'Polimorfismo e interfaces',
      'Collections e exceções'
    ],
    ch: 'Crie um sistema bancário no terminal usando classes e objetos.',
    boss: 'Modele um sistema de biblioteca com herança, interface e tratamento de exceções.',
    bn: 'Colosso Orientado a Objetos',
    it: 'Armadura Java',
    tip: 'Comece desenhando as classes no papel.'
  },
  {
    id: 'castle',
    n: 'Castelo do Mestre',
    col: '#7957D5',
    x: 825,
    y: 150,
    c: [ 'odin', 'ms', 'fcc' ],
    tp: [
      'POO aplicada',
      'Estrutura de projetos',
      'Integração com banco de dados',
      'APIs REST',
      'Testes básicos',
      'Documentação',
      'Deploy',
      'Portfólio'
    ],
    ch: 'Modele as entidades e o banco de dados do seu projeto final.',
    boss: 'Desafio final: desenvolva e publique uma aplicação funcional com API REST e banco de dados.',
    bn: 'O Mestre Sombrio',
    it: 'Coroa do Mestre',
    tip: 'Entregue uma versão mínima primeiro e evolua.'
  }
];
const DIF = ['Fácil', 'Fácil', 'Médio', 'Médio', 'Médio', 'Médio', 'Difícil', 'Difícil'];
const MS = {};
RG.forEach((r, i) => {
  r.i = i;
  const mk = (k, type, title, desc, xp, min, obj, t) => ({ id: r.id + k, r: r.id, type, title, desc, xp, min, obj, t, dif: DIF[i] });
  r.ms = [mk(1, 'Aprendizado', 'Despertar: ' + r.n, `Um guia local apresenta os segredos de ${r.n}. Aprenda os fundamentos para seguir viagem.`, 30, 40, r.tp.slice(0, 4), 'Explique com suas palavras e teste um exemplo de: ' + r.tp[0] + '.'),
    mk(2, 'Prática', 'Treino de campo', 'O guia propõe um exercício para provar que você domina o território.', 50, 60, r.tp.slice(4, 8), r.ch),
    mk(3, 'Chefe de fase', r.bn, `${r.bn} bloqueia a saída da região. Só um projeto prático o derrota.`, 150, 120, ['Planejar a solução', 'Implementar', 'Testar', 'Entregar'], r.boss)];
  r.ms.forEach(m => MS[m.id] = m);
});
const ACH = [['first', 'Primeiro passo', 'Conclua 1 missão', () => cnt() >= 1], ['five', 'Aventureiro', 'Conclua 5 missões', () => cnt() >= 5], ['reg', 'Desbravador', 'Conclua uma região', () => RG.some(rdone)], ['boss', 'Caçador de chefes', 'Derrote um chefe', () => RG.some(r => S.done[r.ms[2].id])], ['st3', 'Chama acesa', 'Estude 3 dias seguidos', () => S.streak >= 3], ['l5', 'Veterano', 'Chegue ao nível 5', () => lvl() >= 5], ['all', 'Mestre da Programação', 'Conclua todas as regiões', () => RG.every(rdone)]];
const COLS = ['#7957D5', '#E85D4A', '#3AA0E8', '#76D68B'];
// perguntas das batalhas: [pergunta, alternativas, indice da correta, explicacao]
const QZ = {
  vila: [
    [
      'O que é um algoritmo?',
      [
        'Uma sequência de passos para resolver um problema',
        'Um tipo de computador',
        'Uma linguagem de marcação'
      ],
      0,
      'Algoritmo é uma sequência finita de passos para resolver um problema. Não é hardware nem linguagem de marcação.'
    ],
    [
      'Qual o valor de x depois de: x = 2 e depois x = x + 3?',
      [ '3', '5', '23' ],
      1,
      'x começa em 2 e recebe 2 + 3 = 5. A atribuição substitui o valor antigo.'
    ],
    [
      'Qual tipo de dado guarda apenas verdadeiro ou falso?',
      [ 'String', 'Inteiro', 'Booleano' ],
      2,
      'Booleano só tem dois valores: verdadeiro e falso. String guarda texto e inteiro guarda números.'
    ],
    [
      'Em: se nota >= 7 então aprovado, o que decide o caminho?',
      [ 'O laço de repetição', 'A condição nota >= 7', 'O nome da variável' ],
      1,
      'A condição é testada: se for verdadeira, executa o ramo aprovado.'
    ],
    [
      'Qual estrutura repete um bloco de código várias vezes?',
      [ 'Condicional', 'Comentário', 'Laço (loop)' ],
      2,
      'Laços como for e while repetem instruções enquanto a condição for verdadeira. Condicional escolhe um caminho, não repete.'
    ]
  ],
  html: [
    [
      'Qual tag define o título principal visível da página?',
      [ '<title>', '<h1>', '<head>' ],
      1,
      '<h1> é o título principal do conteúdo. <title> só aparece na aba do navegador.'
    ],
    [
      'Qual elemento semântico representa o rodapé?',
      [ '<footer>', '<div> com id rodape', '<bottom>' ],
      0,
      '<footer> é a tag semântica própria. A div não tem significado e <bottom> não existe.'
    ],
    [
      'Qual atributo do <img> descreve a imagem para leitores de tela?',
      [ 'src', 'alt', 'href' ],
      1,
      'alt é o texto alternativo, essencial para acessibilidade. src é o caminho do arquivo.'
    ],
    [
      'Como ligar um rótulo a um campo de formulário?',
      [
        'label com atributo for igual ao id do campo',
        'Colocar um span ao lado',
        'Usar a tag legend'
      ],
      0,
      'O for do label aponta para o id do input, o que melhora usabilidade e acessibilidade.'
    ],
    [
      'O que o doctype <!DOCTYPE html> faz?',
      [ 'Cria um título', 'Indica ao navegador que o documento é HTML5', 'Importa o CSS' ],
      1,
      'Ele ativa o modo padrão do navegador para HTML5. Não cria título nem importa estilos.'
    ]
  ],
  css: [
    [
      'Qual a ordem do box model, de dentro para fora?',
      [
        'margin, border, padding, content',
        'content, padding, border, margin',
        'content, border, padding, margin'
      ],
      1,
      'O conteúdo fica no centro, depois vêm padding, border e por fim a margin.'
    ],
    [
      'Qual declaração ativa o Flexbox em um contêiner?',
      [ 'display: flex', 'position: flex', 'flex: display' ],
      0,
      'display: flex transforma o elemento em um contêiner flex. As outras formas não existem.'
    ],
    [
      'Qual seletor escolhe elementos pela classe?',
      [ '#classe', '.classe', '@classe' ],
      1,
      'Classes usam ponto. O # é para id e o @ é para regras como @media.'
    ],
    [
      'Qual unidade é relativa à largura da tela?',
      [ 'px', 'vw', 'pt' ],
      1,
      '1vw é 1% da largura da viewport. px e pt são unidades fixas.'
    ],
    [
      'Qual propriedade define as colunas no CSS Grid?',
      [ 'grid-template-columns', 'flex-direction', 'columns-grid' ],
      0,
      'grid-template-columns define o número e a largura das colunas. flex-direction é do Flexbox.'
    ]
  ],
  js: [
    [
      'Qual palavra declara uma variável que não pode ser reatribuída?',
      [ 'var', 'let', 'const' ],
      2,
      'const impede nova atribuição. var e let permitem trocar o valor.'
    ],
    [
      'O que retorna typeof []?',
      [ 'array', 'object', 'list' ],
      1,
      'Arrays são objetos em JavaScript, por isso retorna object. Use Array.isArray para checar.'
    ],
    [
      'Qual método adiciona um item ao final de um array?',
      [ 'push', 'pop', 'shift' ],
      0,
      'push insere no final. pop remove do final e shift remove do início.'
    ],
    [
      'Qual evento dispara ao clicar em um botão?',
      [ 'hover', 'click', 'submitting' ],
      1,
      'O evento click é o do clique. hover não é evento (o nome é mouseover) e submitting não existe.'
    ],
    [
      'O que o await faz dentro de uma função async?',
      [ 'Pausa a função até a Promise resolver', 'Cancela a Promise', 'Cria um novo laço' ],
      0,
      'await espera a Promise ser resolvida sem travar o resto da página, e devolve o resultado.'
    ]
  ],
  git: [
    [
      'Qual comando registra as alterações no histórico local?',
      [ 'git push', 'git commit', 'git clone' ],
      1,
      'commit grava um ponto no histórico local. push envia ao remoto e clone copia um repositório.'
    ],
    [
      'Qual comando cria uma branch e já muda para ela?',
      [ 'git checkout -b nome', 'git branch -d nome', 'git merge nome' ],
      0,
      'checkout -b (ou switch -c) cria e troca. branch -d apaga e merge une branches.'
    ],
    [
      'Qual comando baixa um repositório remoto pela primeira vez?',
      [ 'git init', 'git clone', 'git add' ],
      1,
      'clone copia o repositório remoto. init cria um novo e add prepara arquivos para o commit.'
    ],
    [
      'Para que serve um Pull Request?',
      [ 'Apagar o histórico', 'Propor mudanças para revisão e merge', 'Instalar o Git' ],
      1,
      'O Pull Request propõe juntar sua branch a outra, permitindo revisão antes do merge.'
    ],
    [
      'O que é um conflito de merge?',
      [
        'Duas alterações diferentes na mesma parte do arquivo',
        'Falta de internet',
        'Um commit sem mensagem'
      ],
      0,
      'O Git não sabe qual versão manter quando duas branches alteram o mesmo trecho, e pede que você resolva.'
    ]
  ],
  py: [
    [
      'Como se define uma função em Python?',
      [ 'function f():', 'def f():', 'fun f():' ],
      1,
      'Em Python usamos def. function é do JavaScript.'
    ],
    [
      'Qual estrutura guarda pares chave e valor?',
      [ 'lista', 'dicionário', 'tupla' ],
      1,
      'O dicionário (dict) associa chaves a valores. Lista e tupla guardam sequências.'
    ],
    [
      'Qual a saída de len([1, 2, 3])?',
      [ '2', '3', '4' ],
      1,
      'len conta os elementos da lista, então o resultado é 3.'
    ],
    [
      'O que delimita um bloco de código em Python?',
      [ 'Chaves { }', 'Indentação', 'Ponto e vírgula' ],
      1,
      'Python usa a indentação para definir blocos. Chaves são de linguagens como Java e JavaScript.'
    ],
    [
      'Qual palavra declara uma classe?',
      [ 'class', 'object', 'struct' ],
      0,
      'Em Python usamos class para declarar uma classe.'
    ]
  ],
  java: [
    [
      'Qual é o ponto de entrada de um programa Java?',
      [ 'void start()', 'public static void main(String[] args)', 'int main()' ],
      1,
      'A JVM começa pelo método main com essa assinatura. int main() é do C.'
    ],
    [
      'Qual conceito esconde atributos com private e getters e setters?',
      [ 'Herança', 'Encapsulamento', 'Polimorfismo' ],
      1,
      'Encapsulamento protege os dados e controla o acesso a eles por métodos.'
    ],
    [
      'Qual palavra faz uma classe herdar de outra?',
      [ 'implements', 'extends', 'inherits' ],
      1,
      'extends herda de uma classe. implements serve para interfaces e inherits não existe em Java.'
    ],
    [
      'Qual coleção não permite elementos repetidos?',
      [ 'List', 'Set', 'ArrayList' ],
      1,
      'Set não aceita duplicados. List e ArrayList aceitam.'
    ],
    [
      'Qual bloco trata exceções?',
      [ 'try / catch', 'if / else', 'switch / case' ],
      0,
      'O código arriscado vai no try e o tratamento do erro vai no catch.'
    ]
  ],
  castle: [
    [
      'Qual verbo HTTP normalmente cria um recurso em uma API REST?',
      [ 'GET', 'POST', 'DELETE' ],
      1,
      'POST cria. GET lê e DELETE remove.'
    ],
    [
      'O que é uma chave primária no banco de dados?',
      [ 'Um identificador único de cada registro', 'Uma senha do banco', 'Um backup' ],
      0,
      'A chave primária identifica cada linha de forma única.'
    ],
    [
      'Qual código HTTP indica recurso não encontrado?',
      [ '200', '404', '500' ],
      1,
      '404 é não encontrado. 200 é sucesso e 500 é erro no servidor.'
    ],
    [
      'Separar o projeto em camadas (controller, service, repository) ajuda a:',
      [
        'Organizar responsabilidades e facilitar a manutenção',
        'Deixar o código mais lento',
        'Evitar o uso de classes'
      ],
      0,
      'Cada camada tem uma função clara, o que facilita testar e alterar o sistema.'
    ],
    [
      'Para que serve o arquivo README?',
      [ 'Documentar como entender e rodar o projeto', 'Guardar senhas', 'Compilar o código' ],
      0,
      'O README apresenta o projeto e explica como instalar e executar. Nunca guarde senhas nele.'
    ]
  ]
};

// nomes dos inimigos de cada missao
const BNM = {
  vila1: 'Pedrinha do Bug',
  vila2: 'Sentinela de Pedra',
  vila3: 'Golem do Algoritmo',
  html1: 'Broto de Tag',
  html2: 'Guardião da Folha',
  html3: 'Treant das Tags',
  css1: 'Filhote de Margem',
  css2: 'Drake do Padding',
  css3: 'Dragão das Margens',
  js1: 'Gatinho Callback',
  js2: 'Guardião da Duna',
  js3: 'Esfinge Assíncrona',
  git1: 'Bolinha de Neve',
  git2: 'Yeti Brancher',
  git3: 'Yeti dos Conflitos',
  py1: 'Cobrinha Loop',
  py2: 'Naja da Lista',
  py3: 'Serpente Indentada',
  java1: 'Robozinho Bean',
  java2: 'Autômato Classe',
  java3: 'Colosso Orientado a Objetos',
  castle1: 'Aprendiz Sombrio',
  castle2: 'Feiticeiro do Deploy',
  castle3: 'O Mestre Sombrio'
};
