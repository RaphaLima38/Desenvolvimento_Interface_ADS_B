<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-escuro.svg">
  <img width="100%" src="./assets/banner-claro.svg" alt="Desenvolvimento de Interface: atividades e laboratórios da disciplina no curso de ADS do CEUB">
</picture>

<p align="center">
  <a href="https://raphalima38.github.io/Desenvolvimento_Interface_ADS_B/"><b>Abrir o site com os laboratórios funcionando</b></a>
  &nbsp;|&nbsp;
  <a href="#progresso">Progresso</a>
  &nbsp;|&nbsp;
  <a href="#estrutura-do-repositório">Estrutura</a>
  &nbsp;|&nbsp;
  <a href="#como-executar">Como executar</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/site-GitHub%20Pages-1E6BFF?style=flat-square&logo=github" alt="Site no GitHub Pages">
  <img src="https://img.shields.io/badge/licen%C3%A7a-CC0-555?style=flat-square" alt="Licença CC0">
</p>

## Sobre

Este repositório reúne as atividades da disciplina **Desenvolvimento de Interface**, organizadas por módulo e por aula. Cada laboratório tem a própria pasta com o código, um README explicando o que foi feito e um link para abrir a página funcionando no navegador.

| | |
|:--|:--|
| **Curso** | Análise e Desenvolvimento de Sistemas (ADS) |
| **Instituição** | CEUB, Brasília |
| **Disciplina** | Desenvolvimento de Interface |
| **Professora** | Kadidja Valéria |
| **Aluno** | Raphael Victor ([@RaphaLima38](https://github.com/RaphaLima38)) |
| **Tecnologias** | HTML, CSS e JavaScript, sem bibliotecas |

## Progresso

| Módulo e aula | Atividade | Status | Links |
|:--|:--|:--|:--|
| Módulo 1: HTML | Página temática | 📝 Enunciado | [Enunciado](01-html/atividade-pagina-tematica) |
| JavaScript, aula 1 (5 nov) | Exercícios no console | ✅ Concluído | [Registro](02-javascript/aula-01-introducao-variaveis-operadores/exercicios-console/console-05-11-2026.md) |
| JavaScript, aula 1 (5 nov) | Lab 1: primeira aplicação | ✅ Concluído | [Ao vivo](https://raphalima38.github.io/Desenvolvimento_Interface_ADS_B/02-javascript/aula-01-introducao-variaveis-operadores/lab-01-primeira-aplicacao/) · [Código](02-javascript/aula-01-introducao-variaveis-operadores/lab-01-primeira-aplicacao) |
| JavaScript, aula 1 (5 nov) | Lab 2: calculadora de operações | ✅ Concluído | [Ao vivo](https://raphalima38.github.io/Desenvolvimento_Interface_ADS_B/02-javascript/aula-01-introducao-variaveis-operadores/lab-02-calculadora-operacoes/) · [Código](02-javascript/aula-01-introducao-variaveis-operadores/lab-02-calculadora-operacoes) |
| JavaScript, aula 2 (26 nov) | Lab 1: verificador de idade | ✅ Concluído | [Ao vivo](https://raphalima38.github.io/Desenvolvimento_Interface_ADS_B/02-javascript/aula-02-condicionais-validacao/lab-01-verificador-de-idade/) · [Código](02-javascript/aula-02-condicionais-validacao/lab-01-verificador-de-idade) |
| JavaScript, aula 2 (26 nov) | Lab 2: calculadora de média | 🚧 Em andamento | [Ao vivo](https://raphalima38.github.io/Desenvolvimento_Interface_ADS_B/02-javascript/aula-02-condicionais-validacao/lab-02-calculadora-de-media/) · [Código](02-javascript/aula-02-condicionais-validacao/lab-02-calculadora-de-media) |

## Laboratórios

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="02-javascript/aula-01-introducao-variaveis-operadores/lab-02-calculadora-operacoes"><img src="assets/capturas/a1-lab02.png" alt="Calculadora de operações mostrando soma, subtração e multiplicação de 12 e 4"></a>
      <b>Calculadora de operações</b> · aula 1<br>
      Lê dois números e mostra as quatro operações, tratando campo vazio e divisão por zero.
    </td>
    <td width="50%" valign="top">
      <a href="02-javascript/aula-02-condicionais-validacao/lab-01-verificador-de-idade"><img src="assets/capturas/a2-lab01.png" alt="Verificador de idade mostrando a mensagem Maior de idade para 19 anos"></a>
      <b>Verificador de idade</b> · aula 2<br>
      Valida a entrada (vazia, inteira, de 0 a 120) e decide com <code>if</code>/<code>else</code>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="02-javascript/aula-01-introducao-variaveis-operadores/lab-01-primeira-aplicacao"><img src="assets/capturas/a1-lab01.png" alt="Página com o título Minha primeira aplicação JavaScript"></a>
      <b>Primeira aplicação</b> · aula 1<br>
      HTML ligado a um script que escreve no console do navegador.
    </td>
    <td width="50%" valign="top">
      <a href="02-javascript/aula-02-condicionais-validacao/lab-02-calculadora-de-media"><img src="assets/capturas/a2-lab02.png" alt="Formulário da calculadora de média com três campos de nota"></a>
      <b>Calculadora de média</b> · aula 2 · em andamento<br>
      Estrutura pronta; faltam validação, cálculo e situação final.
    </td>
  </tr>
</table>

## Estrutura do repositório

```text
Desenvolvimento_Interface_ADS_B/
├── 01-html/                                  Módulo 1: HTML
│   └── atividade-pagina-tematica/            Enunciado da página sobre um tema
├── 02-javascript/                            Módulo 2: JavaScript
│   ├── aula-01-introducao-variaveis-operadores/
│   │   ├── material/                         Apostila (PDF e Markdown) e lista de exercícios
│   │   ├── exercicios-console/               Registro da prática no DevTools
│   │   ├── lab-01-primeira-aplicacao/
│   │   └── lab-02-calculadora-operacoes/
│   └── aula-02-condicionais-validacao/
│       ├── lab-01-verificador-de-idade/
│       └── lab-02-calculadora-de-media/
├── assets/                                   Banner, capturas e estilo do site
├── index.html                                Página inicial do site (GitHub Pages)
└── LICENSE
```

**Convenções usadas**

- Módulos numerados na ordem da disciplina (`01-html`, `02-javascript`).
- Aulas como `aula-NN-tema` e laboratórios como `lab-NN-nome`, em minúsculas e sem acentos, para os links funcionarem em qualquer sistema.
- Toda pasta de aula e de laboratório tem um `README.md` com objetivo, conceitos e como testar.
- O código de cada laboratório está como foi feito em aula; a organização mudou só pastas e nomes.

## Como executar

**No navegador, sem instalar nada:** abra o [site da disciplina](https://raphalima38.github.io/Desenvolvimento_Interface_ADS_B/) e clique em qualquer laboratório.

**No computador:**

```bash
git clone https://github.com/RaphaLima38/Desenvolvimento_Interface_ADS_B.git
cd Desenvolvimento_Interface_ADS_B
```

Depois abra o `index.html` de qualquer laboratório no navegador, ou use a extensão **Live Server** do VS Code para recarregar a página a cada alteração. Para ver as mensagens dos scripts, abra o DevTools com <kbd>F12</kbd> e vá na aba **Console**.

## Linha do tempo

| Data | O que aconteceu |
|:--|:--|
| 29/10/2026 | Repositório criado para a disciplina |
| 05/11/2026 | JavaScript, aula 1: variáveis e operadores; exercícios no console |
| 12/11/2026 | Primeira aplicação, calculadora de operações e enunciado da página temática |
| 26/11/2026 | JavaScript, aula 2: condicionais e validação de entradas |

## Licença

O código deste repositório está em domínio público ([CC0 1.0](LICENSE)). Os materiais de aula em `material/` pertencem à disciplina e foram incluídos para estudo.
