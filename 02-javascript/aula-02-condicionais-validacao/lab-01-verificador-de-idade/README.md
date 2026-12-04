# Lab 1: verificador de idade

**Aula 2** · ✅ Concluído · [Abrir ao vivo](https://raphalima38.github.io/Desenvolvimento_Interface_ADS_B/02-javascript/aula-02-condicionais-validacao/lab-01-verificador-de-idade/)

<img src="../../../assets/capturas/a2-lab01.png" width="480" alt="Verificador mostrando Maior de idade para 19 anos">

## O que faz

Recebe uma idade e informa se a pessoa é maior ou menor de idade, recusando entradas inválidas.

## Conceitos

- `trim()` para tirar espaços do que foi digitado.
- `Number.isInteger` e faixa de 0 a 120 para validar.
- `return` antecipado para parar quando a entrada é inválida.
- Decisão com `if`/`else`.
- Script com `defer` e resultado com `role="status"` e `aria-live`.

## Como testar

| Entrada | Resultado esperado |
|:--|:--|
| 19 | Maior de idade. |
| 15 | Menor de idade. |
| 18 | Maior de idade. |
| Campo vazio | Informe a idade. |
| 130 ou 17.5 | Idade inválida. |

[Voltar à aula](../README.md)
