# Introdução à Computação — MAC0115

Site didático com conteúdos em Python editáveis e executáveis diretamente no navegador.

## Tecnologias

- **Zensical:** utilizado para gerar e organizar o site a partir de arquivos Markdown.
- **Pyodide:** permite executar Python no navegador por meio de WebAssembly.
- **GitHub Pages:** utilizado para hospedar o site.
- **GitHub Actions:** automatiza a compilação e a publicação do site.

## Desenvolvimento local

Requer Python 3.11 ou superior.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e .
zensical serve
```

Após executar o comando `zensical serve`, o site estará disponível localmente no endereço indicado pelo terminal. As alterações nos arquivos são refletidas durante o desenvolvimento.

## Como adicionar novos conteúdos

Os conteúdos do site ficam armazenados na pasta `docs/`. As páginas são escritas em Markdown (`.md`).

### 1. Criando uma nova página

Para adicionar uma nova aula, basta criar um arquivo Markdown dentro de `docs/aulas/`.

Por exemplo:

```text
docs/
├── index.md
├── aulas/
│   ├── 01-introducao.md
│   ├── 02-variaveis.md
│   └── 03-condicionais.md
└── exercicios/
    └── index.md
```

Não é necessário criar arquivos HTML: o Zensical transforma os arquivos Markdown em páginas do site automaticamente.

### 2. Adicionando a página à navegação

Depois de criar o arquivo, é necessário incluí-lo na configuração `zensical.toml`, dentro da lista `nav`.

Por exemplo:

```toml
nav = [
  { "Início" = "index.md" },
  { "Aulas" = [
    { "01 — Introdução à programação" = "aulas/01-introducao.md" },
    { "02 — Variáveis e tipos" = "aulas/02-variaveis.md" },
    { "03 — Estruturas condicionais" = "aulas/03-condicionais.md" },
  ] },
  { "Exercícios" = "exercicios/index.md" },
]
```

O nome apresentado entre aspas é o texto exibido no menu, enquanto o caminho indica a localização do arquivo dentro de `docs/`.

### 3. Inserindo códigos Python executáveis

Além dos blocos de código convencionais do Markdown, o site permite inserir células Python que podem ser editadas e executadas diretamente pelo estudante.

Para isso, utilize a seguinte estrutura HTML no arquivo Markdown:

```html
<div class="python-cell" data-python-cell>
  <div class="python-cell__toolbar">
    <span class="python-cell__label">Exemplo — Soma</span>
    <button type="button" data-run-python>Executar ▶</button>
  </div>
  <textarea data-python-source rows="4" spellcheck="false">a = 10
b = 20

print(a + b)</textarea>
  <pre class="python-cell__output" data-python-output aria-live="polite">A saída aparecerá aqui.</pre>
</div>
```

Essa estrutura contém três elementos principais:

- **`data-python-cell`:** identifica o contêiner da célula Python.
- **`data-python-source`:** é a área de texto na qual o estudante pode editar o código.
- **`data-run-python`:** identifica o botão responsável por executar o código.
- **`data-python-output`:** indica onde será apresentada a saída da execução.

O arquivo `docs/javascripts/python-runner.js` contém a implementação responsável por carregar o Pyodide e executar os códigos. Portanto, não é necessário implementar um mecanismo de execução para cada nova célula: basta reutilizar a estrutura apresentada.

É possível inserir várias células na mesma página. O ambiente Python é compartilhado entre elas enquanto a página permanece aberta.


### 4. Adicionando imagens e outros arquivos

Arquivos complementares podem ser armazenados dentro de `docs/`, em pastas específicas.

Por exemplo:

```text
docs/
├── imagens/
│   └── exemplo.png
├── materiais/
│   └── atividade.pdf
└── aulas/
    └── 03-condicionais.md
```

Para inserir uma imagem em uma página Markdown:

```markdown
![Descrição da imagem](../imagens/exemplo.png)
```

Para disponibilizar um PDF:

```markdown
[Baixar atividade](../materiais/atividade.pdf)
```

Os caminhos são relativos à localização do arquivo Markdown.

## Publicação

O workflow localizado em `.github/workflows/deploy.yml` compila o site e publica no GitHub Pages automaticamente a cada push na branch `main`.

Assim, para disponibilizar novos conteúdos:

1. Crie ou edite os arquivos dentro de `docs/`.
2. Atualize o `zensical.toml` caso tenha criado novas páginas que devam aparecer no menu.
3. Teste as alterações localmente com `zensical serve`.
4. Envie as alterações para a branch `main` do GitHub.

O GitHub Actions executará a compilação e, se tudo ocorrer corretamente, atualizará o site automaticamente.

**Importante:** os códigos Python são executados no navegador do estudante. A execução não envia automaticamente as respostas ao professor, e nem todos os pacotes Python convencionais são compatíveis com o Pyodide.

## Endereço do site

[https://miguelruda.github.io/MAC0115/](https://miguelruda.github.io/MAC0115/)
