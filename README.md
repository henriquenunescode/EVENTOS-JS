# 📌 Eventos em JavaScript

Coleção de 6 mini-projetos práticos que exploram os principais eventos do DOM em JavaScript puro. Cada pasta é um exemplo independente, com HTML, CSS (quando necessário) e um arquivo `script.js` comentado.

---

## 📁 Estrutura do Projeto

```
EVENTOS-JS/
├── 01-click/        → Evento click — formulário simples
├── 02-input/        → Evento input vs change — conversor de temperaturas
├── 03-keydown/      → Evento keydown — nave espacial controlada pelo teclado
├── 04-mousemove/    → Eventos de mouse — quadrado arrastável (drag)
├── 05-bubbling/     → Event bubbling — menu de pizzas com delegação de eventos
└── 06-default/      → Prevenção de comportamento padrão (preventDefault)
```

---

## 🚀 Como Usar

Não há dependências externas. Basta abrir o arquivo `index.html` de cada pasta diretamente no navegador, ou usar uma extensão como o **Live Server** no VS Code para melhor experiência.

---

## 📂 Detalhes de Cada Projeto

### 01 — `click`

**Evento:** `click`

Formulário com dois campos (nome e idade). Ao clicar no botão **Enviar**, o script valida se os campos estão preenchidos, exibe uma mensagem de boas-vindas no parágrafo de resultado, limpa os campos e retorna o foco ao primeiro input.

**Conceitos abordados:**
- `addEventListener('click', ...)`
- Leitura e limpeza de valores de inputs (`element.value`)
- Validação básica de formulário
- `element.focus()`

---

### 02 — `input`

**Evento:** `input` (e comparativo com `change`)

Conversor bidirecional de temperaturas entre **Celsius** e **Fahrenheit**. Ao digitar em qualquer campo, o outro é atualizado em tempo real.

O código inclui um bloco comentado com a versão usando `change`, acompanhado de uma explicação da diferença:

> `input` — dispara a cada alteração no campo.  
> `change` — dispara apenas quando o campo perde o foco após ser editado.

**Conceitos abordados:**
- `addEventListener('input', ...)` vs `addEventListener('change', ...)`
- `parseFloat()` para leitura de números com casas decimais
- Conversão matemática entre unidades

---

### 03 — `keydown`

**Evento:** `keydown`

Nave espacial (imagem) que se move pela tela conforme as teclas pressionadas. Suporta tanto as **setas do teclado** quanto as teclas **W / A / S / D**. Pressionar `Escape` recentra a nave na janela.

**Conceitos abordados:**
- `addEventListener('keydown', ...)`
- `event.key` para identificar a tecla pressionada
- Posicionamento absoluto via `element.style.left` e `element.style.top`
- `window.innerWidth` e `window.innerHeight`
- CSS: `position: absolute`, `transform: translate(-50%, -50%)`, `transition`

**Controles:**

| Tecla | Ação |
|-------|------|
| `W` ou `↑` | Mover para cima |
| `S` ou `↓` | Mover para baixo |
| `A` ou `←` | Mover para esquerda |
| `D` ou `→` | Mover para direita |
| `Escape` | Centralizar na tela |

---

### 04 — `mousemove`

**Eventos:** `mousedown`, `mouseup`, `mousemove`

Um quadrado vermelho que pode ser **arrastado** pelo cursor do mouse. Exibe as coordenadas X e Y do mouse em tempo real enquanto está sendo arrastado.

**Conceitos abordados:**
- Combinação de `mousedown`, `mouseup` e `mousemove` para simular drag
- `event.clientX` e `event.clientY`
- Flag `isDragging` para controle de estado
- CSS: `pointer-events: none` no texto interno para não interferir no arrasto

---

### 05 — `bubbling`

**Evento:** `dblclick` com **delegação de eventos**

Menu com 12 sabores de pizza. Ao dar **duplo clique** em um item, ele é destacado em verde (selecionado) ou volta ao preto (desmarcado). O listener é registrado apenas no elemento `<ul>` pai, aproveitando o *event bubbling*.

**Conceitos abordados:**
- `addEventListener('dblclick', ...)`
- **Event bubbling**: o evento gerado no `<li>` "sobe" até o `<ul>`
- **Delegação de eventos**: um único listener gerencia todos os filhos
- `event.target` e `event.target.tagName` para identificar o elemento clicado
- Alternância de estilo com verificação de `element.style.color`

---

### 06 — `default`

**Método:** `event.preventDefault()`

Demonstra a prevenção de comportamentos padrão do navegador em dois cenários:

1. **Clique com botão direito** (`contextmenu`) — o menu de contexto nativo é bloqueado.
2. **Copiar texto** (`copy`) — a ação de cópia é interceptada e substituída por uma mensagem personalizada no clipboard.

**Conceitos abordados:**
- `event.preventDefault()` para cancelar comportamentos padrão
- Evento `contextmenu`
- Evento `copy` e manipulação do `event.clipboardData`

---

## 🧠 Conceitos Gerais Cobertos

| Conceito | Exemplos |
|---|---|
| `addEventListener` | Todos os projetos |
| Objeto `event` e suas propriedades | `event.key`, `event.target`, `event.clientX/Y`, `event.clipboardData` |
| `preventDefault()` | 06-default |
| Event Bubbling | 05-bubbling |
| Delegação de Eventos | 05-bubbling |
| Manipulação de CSS via JS | 03-keydown, 04-mousemove, 05-bubbling |

---

## 🛠 Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+) — sem frameworks ou bibliotecas externas
