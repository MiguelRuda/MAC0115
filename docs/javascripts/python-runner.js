/* Células Python editáveis executadas com Pyodide. */
const PYODIDE_INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
let pyodidePromise = null;

function loadPyodideOnce() {
  if (!pyodidePromise) {
    pyodidePromise = new Promise((resolve, reject) => {
      const start = () => window.loadPyodide({ indexURL: PYODIDE_INDEX_URL }).then(resolve).catch(reject);
      if (typeof window.loadPyodide === "function") { start(); return; }
      const script = document.createElement("script");
      script.src = PYODIDE_INDEX_URL + "pyodide.js";
      script.async = true;
      script.onload = start;
      script.onerror = () => reject(new Error("Não foi possível carregar o Pyodide. Verifique sua conexão."));
      document.head.appendChild(script);
    });
  }
  return pyodidePromise;
}

function initializePythonCells() {
  document.querySelectorAll("[data-python-cell]").forEach((cell) => {
    if (cell.dataset.initialized === "true") return;
    const button = cell.querySelector("[data-run-python]");
    const editor = cell.querySelector("[data-python-source]");
    const output = cell.querySelector("[data-python-output]");
    if (!button || !editor || !output) return;
    cell.dataset.initialized = "true";
    button.addEventListener("click", async () => {
      button.disabled = true;
      button.textContent = "Carregando...";
      output.textContent = "";
      try {
        const pyodide = await loadPyodideOnce();
        pyodide.setStdout({ batched: (message) => { output.textContent += message + "\n"; } });
        pyodide.setStderr({ batched: (message) => { output.textContent += message + "\n"; } });
        button.textContent = "Executando...";
        await pyodide.runPythonAsync(editor.value);
        if (!output.textContent.trim()) output.textContent = "Execução concluída (sem saída).";
      } catch (error) {
        output.textContent += "Erro:\n" + error;
      } finally {
        button.disabled = false;
        button.textContent = "Executar ▶";
      }
    });
  });
}
if (typeof document$ !== "undefined") document$.subscribe(initializePythonCells);
else document.addEventListener("DOMContentLoaded", initializePythonCells);
