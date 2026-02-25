const lines = [
  { type: "text", content: "IBM PC-DOS Version 2.0" },
  { type: "text", content: "Copyright (C) IBM Corp." },
  { type: "text", content: "" },

  { type: "text", content: "C:\\> load context.exe" },
  { type: "text", content: "Periodo: 1975 a 1990" },
  { type: "text", content: "Tecnologia e Globalizacao" },
  { type: "text", content: "Cenario de globalizacao crescente" },
  { type: "text", content: "Aumento da competitividade entre empresas" },
  { type: "text", content: "Necessidade de eficiencia, controle e planejamento" },
  { type: "text", content: "" },

  { type: "text", content: "C:\\> run automation.bat" },
  { type: "text", content: "Avanco da automacao industrial" },
  { type: "image", src: "images/automacao.jpg" },
  { type: "text", content: "Introducao de maquinas e linhas automatizadas" },
  { type: "text", content: "Aumento da produtividade industrial" },
  { type: "text", content: "" },

  { type: "text", content: "C:\\> start mrp.sys" },
  { type: "text", content: "Surgimento dos sistemas MRP" },
  { type: "image", src: "images/mrp.png" },
  { type: "text", content: "Planejamento das Necessidades de Materiais" },
  { type: "text", content: "Controle de estoque baseado em dados" },
  { type: "text", content: "" },

  { type: "text", content: "C:\\> connect corporate_it.net" },
  { type: "text", content: "Expansao da informatica nas empresas" },
  { type: "image", src: "images/informatica.jpg" },
  { type: "text", content: "Digitalizacao de processos empresariais" },
  { type: "text", content: "" },

  { type: "text", content: "C:\\> install erp_sap.exe" },
  { type: "text", content: "Evolucao para sistemas ERP (SAP)" },
  { type: "image", src: "images/erp.png" },
  { type: "text", content: "Integracao entre setores organizacionais" },
  { type: "text", content: "Planejamento estrategico empresarial" },
  { type: "text", content: "" },

  { type: "text", content: "C:\\> system_status" },
  { type: "text", content: "Integration: OK" },
  { type: "text", content: "Planning: STRATEGIC" },
  { type: "text", content: "Globalization: ACTIVE" },
  { type: "text", content: "" },

  { type: "text", content: "C:\\> end_presentation.exe" },
  { type: "text", content: "===============================" },
  { type: "text", content: " END OF PRESENTATION " },
  { type: "text", content: "===============================" },
  { type: "text", content: "" },
  { type: "text", content: "Press any key to continue..." }
];

let index = 0;
let isTyping = false;
let lastActionTime = 0;
const ACTION_DELAY = 300;

const output = document.getElementById("output");

// 🔽 FUNÇÃO DE SCROLL FORÇADO (A CHAVE DO PROBLEMA)
function forceScroll() {
  output.scrollTop = output.scrollHeight;
  requestAnimationFrame(() => {
    output.scrollTop = output.scrollHeight;
  });
}

// ▮ cursor
function addCursor() {
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  cursor.textContent = "█";
  output.appendChild(cursor);
  forceScroll();
}

function removeCursor() {
  const cursor = document.querySelector(".cursor");
  if (cursor) cursor.remove();
}

// ⌨️ digitação letra por letra
function typeText(text, element, callback) {
  let i = 0;
  isTyping = true;

  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      forceScroll();
      setTimeout(typing, 45);
    } else {
      isTyping = false;
      callback();
    }
  }

  typing();
}

// ▶ próxima linha
function nextLine() {
  if (index >= lines.length || isTyping) return;

  removeCursor();
  const item = lines[index];

  if (item.type === "text") {
    const line = document.createElement("div");
    line.className = "terminal-line";
    output.appendChild(line);

    typeText(item.content, line, () => {
      addCursor();
      index++;
    });
    return;
  }

  if (item.type === "image") {
    const img = document.createElement("img");
    img.src = item.src;
    img.className = "terminal-image";
    output.appendChild(img);
    forceScroll();
  }

  addCursor();
  index++;
}

// 🎮 CONTROLES
document.addEventListener("keydown", (event) => {
  const now = Date.now();
  if (
    (event.key === "Enter" ||
     event.key === "ArrowRight" ||
     event.key === "ArrowDown") &&
    now - lastActionTime > ACTION_DELAY
  ) {
    lastActionTime = now;
    nextLine();
  }
});

document.addEventListener("click", () => {
  const now = Date.now();
  if (now - lastActionTime > ACTION_DELAY) {
    lastActionTime = now;
    nextLine();
  }
});

// inicia
addCursor();    