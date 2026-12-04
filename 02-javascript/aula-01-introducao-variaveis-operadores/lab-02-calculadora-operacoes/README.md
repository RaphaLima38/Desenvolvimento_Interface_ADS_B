# Lab 2: calculadora de operações

**Aula 1** · ✅ Concluído · [Abrir ao vivo](https://raphalima38.github.io/Desenvolvimento_Interface_ADS_B/02-javascript/aula-01-introducao-variaveis-operadores/lab-02-calculadora-operacoes/)

<img src="../../../assets/capturas/a1-lab02.png" width="480" alt="Calculadora mostrando os resultados para 12 e 4">

## O que faz

Lê dois números digitados e, ao clicar em **Calcular**, mostra soma, subtração, multiplicação e divisão.

## Conceitos

- Evento de clique com `addEventListener`.
- Conversão do texto dos campos com `Number()`.
- Validação: avisa quando algum campo está vazio e evita a divisão por zero.
- Resultado montado com template string e escrito na página.
- Área de resultado com `aria-live="polite"`, para leitores de tela anunciarem o resultado.
- Estilo próprio em `style.css`: cartão centralizado, campos e botão.

## Como testar

| Entrada | Resultado esperado |
|:--|:--|
| 12 e 4 | Soma 16, subtração 8, multiplicação 48, divisão 3 |
| 10 e 0 | Divisão: "Não é possível dividir por zero." |
| Um campo vazio | "Preencha os dois números." |

| Arquivo | Função |
|:--|:--|
| `index.html` | Campos, botão e área de resultado |
| `style.css` | Aparência da calculadora |
| `script.js` | Leitura, validação e cálculos |

[Voltar à aula](../README.md)
