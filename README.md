# Introdução à Computação — MAC0115

Site didático com códigos em Python editáveis e executáveis diretamente no navegador.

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

Endereço do site: https://miguelruda.github.io/MAC0115/
