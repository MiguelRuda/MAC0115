# Aula 02 — Variáveis e tipos de dados

## O que é uma variável?
Uma variável é um nome associado a um valor que pode ser utilizado durante a execução de um programa. Em Python, usamos o operador = para atribuir um valor a uma variável.

<div class="python-cell" data-python-cell>
  <div class="python-cell__toolbar"><span class="python-cell__label">Exemplo 1 — Atribuição</span><button type="button" data-run-python>Executar ▶</button></div>
  <textarea data-python-source rows="4" spellcheck="false">idade = 20
nome = "Ana"
print(nome)
print(idade)</textarea>
  <pre class="python-cell__output" data-python-output aria-live="polite">A saída aparecerá aqui.</pre>
</div>

## Tipos básicos
| Tipo | Significado | Exemplo |
|---|---|---|
| int | Número inteiro | 42 |
| float | Número real | 3.14 |
| str | Texto | "Python" |
| bool | Valor lógico | True ou False |

Podemos consultar o tipo de um valor usando type().

<div class="python-cell" data-python-cell>
  <div class="python-cell__toolbar"><span class="python-cell__label">Exemplo 2 — Tipos</span><button type="button" data-run-python>Executar ▶</button></div>
  <textarea data-python-source rows="5" spellcheck="false">a = 10
b = 2.5
c = "computação"
d = True
print(type(a), type(b), type(c), type(d))</textarea>
  <pre class="python-cell__output" data-python-output aria-live="polite">A saída aparecerá aqui.</pre>
</div>

## Operações aritméticas
| Operador | Operação |
|---|---|
| + | Adição |
| - | Subtração |
| * | Multiplicação |
| / | Divisão |
| // | Divisão inteira |
| % | Resto da divisão |
| ** | Potenciação |

<div class="python-cell" data-python-cell>
  <div class="python-cell__toolbar"><span class="python-cell__label">Exemplo 3 — Operações</span><button type="button" data-run-python>Executar ▶</button></div>
  <textarea data-python-source rows="6" spellcheck="false">a = 17
b = 5
print(a + b)
print(a / b)
print(a // b)
print(a % b)
print(a ** 2)</textarea>
  <pre class="python-cell__output" data-python-output aria-live="polite">A saída aparecerá aqui.</pre>
</div>

## Para praticar
Crie duas variáveis com números inteiros e imprima a soma, a diferença e o produto entre elas.
