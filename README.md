# Introdução à Computação — MAC0115

Site didático com conteúdo em Markdown e exemplos de Python editáveis e executáveis diretamente no navegador.

## Tecnologias
- Zensical para gerar o site.
- Pyodide para executar Python no navegador via WebAssembly.
- GitHub Pages para hospedagem e GitHub Actions para publicação automática.

## Desenvolvimento local
Requer Python 3.11 ou superior.

    python3 -m venv .venv
    source .venv/bin/activate
    pip install -e .
    zensical serve

## Publicação
O workflow em .github/workflows/deploy.yml compila o site e publica no GitHub Pages a cada push na branch main. Em Settings > Pages, selecione GitHub Actions como origem de publicação.

Endereço esperado: https://miguelruda.github.io/MAC0115/

## Observações
O código é executado no navegador do estudante com Pyodide. A primeira execução baixa o runtime. O estado Python é compartilhado entre células enquanto a página permanece aberta. A execução não envia automaticamente respostas ao professor. Nem todos os pacotes Python convencionais funcionam no WebAssembly.
