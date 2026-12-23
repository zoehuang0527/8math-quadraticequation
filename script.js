"use strict";

const mathOptions = {
  delimiters: [{ left: "\\(", right: "\\)", display: false }],
  output: "mathml"
};

function setMathText(element, text) {
  element.textContent = text;
  renderMathInElement(element, mathOptions);
}

const questions = [
  {
    title: "用因式分解求解",
    equation: String.raw`\(x^2 - 7x + 12 = 0\)`,
    roots: [[3n, 1n], [4n, 1n]],
    hint: String.raw`找兩個數，它們的乘積是 \(12\)，和是 \(-7\)。`,
    steps: [
      String.raw`\(-3\) 和 \(-4\) 的乘積是 \(12\)，和是 \(-7\)。`,
      String.raw`左式可分解為 \((x - 3)(x - 4) = 0\)。`,
      String.raw`令 \(x - 3 = 0\) 或 \(x - 4 = 0\)，得到 \(x = 3\) 或 \(x = 4\)。`
    ],
    success: String.raw`答對了！\(3\) 和 \(4\) 代入原式都會讓等式成立。`
  },
  {
    title: "用配方法求解",
    equation: String.raw`\(x^2 + 6x + 5 = 0\)`,
    roots: [[-5n, 1n], [-1n, 1n]],
    hint: String.raw`把 \(5\) 移到右邊後，等式兩邊要同加 \((6 \div 2)^2\)。`,
    steps: [
      String.raw`移項得到 \(x^2 + 6x = -5\)。`,
      String.raw`等式兩邊同加 \(9\)，得到 \((x + 3)^2 = 4\)。`,
      String.raw`因此 \(x + 3 = \pm 2\)，所以 \(x = -1\) 或 \(x = -5\)。`
    ],
    success: "答對了！你找到了平方根的正、負兩種情況。"
  },
  {
    title: "用公式解求解",
    equation: String.raw`\(6x^2 + x - 2 = 0\)`,
    formula: [6n, 1n, -2n],
    hint: String.raw`先寫下 \(a = 6\)、\(b = 1\)、\(c = -2\)。代入判別式時，留意 \(c\) 的負號。`,
    steps: [
      String.raw`\(D = 1^2 - 4 \times 6 \times (-2) = 49\)。`,
      String.raw`代入公式，得到 \(x = \dfrac{-1 \pm \sqrt{49}}{12} = \dfrac{-1 \pm 7}{12}\)。`,
      String.raw`分別代入正、負號並約分，得到 \(x = \frac{1}{2}\) 或 \(x = -\frac{2}{3}\)。`
    ],
    success: String.raw`答對了！兩個根分別是 \(\frac{1}{2}\) 和 \(-\frac{2}{3}\)。`
  },
  {
    title: "用公式解求解",
    equation: String.raw`\(3x^2 - 2x - 2 = 0\)`,
    formula: [3n, -2n, -2n],
    hint: String.raw`先找出 \(a = 3\)、\(b = -2\)、\(c = -2\)，算出判別式再代入公式。`,
    steps: [
      String.raw`\(D = (-2)^2 - 4 \times 3 \times (-2) = 28\)。`,
      String.raw`代入公式，得到 \(x = \dfrac{2 \pm \sqrt{28}}{6}\)。`,
      String.raw`因為 \(\sqrt{28} = 2\sqrt{7}\)，約分得 \(x = \dfrac{1 \pm \sqrt{7}}{3}\)。`
    ],
    success: String.raw`答對了！兩個根可寫成 \(\dfrac{1 \pm \sqrt{7}}{3}\)。`
  },
  {
    title: "選解法，再求解",
    equation: String.raw`\(x^2 + x - 12 = 0\)`,
    roots: [[-4n, 1n], [3n, 1n]],
    formula: [1n, 1n, -12n],
    method: "factor",
    strategy: String.raw`這題用因式分解很省力，\(4\) 和 \(-3\) 的乘積是 \(-12\)，和是 \(1\)。`,
    hint: String.raw`觀察常數項 \(-12\) 和一次項係數 \(1\)。想想能不能直接把左式拆成兩個因式。`,
    steps: [
      String.raw`\(4\) 和 \(-3\) 的乘積是 \(-12\)，和是 \(1\)，適合用因式分解。`,
      String.raw`左式可分解為 \((x + 4)(x - 3) = 0\)。`,
      String.raw`因此 \(x = -4\) 或 \(x = 3\)。`
    ],
    success: String.raw`答對了！\(-4\) 和 \(3\) 都是方程式的根。`
  },
  {
    title: "選解法，再求解",
    equation: String.raw`\(x^2 + 8x + 16 = 0\)`,
    roots: [[-4n, 1n]],
    formula: [1n, 8n, 16n],
    method: "square",
    strategy: String.raw`一次項係數的一半是 \(4\)，而 \(4^2\) 就是常數項 \(16\)，可以直接寫成完全平方。`,
    hint: String.raw`一次項係數 \(8\) 的一半是多少？它的平方和常數項有什麼關係？`,
    steps: [
      String.raw`\(8 \div 2 = 4\)，且 \(4^2 = 16\)，左式剛好是完全平方。`,
      String.raw`將方程式寫成 \((x + 4)^2 = 0\)。`,
      String.raw`只有 \(x + 4 = 0\) 才能讓平方等於 \(0\)，所以重根是 \(x = -4\)。`
    ],
    success: String.raw`答對了！這題只有一個實數解，\(-4\) 是重根。`
  },
  {
    title: "選解法，再求解",
    equation: String.raw`\(2x^2 - 3x + 4 = 0\)`,
    roots: [],
    formula: [2n, -3n, 4n],
    method: "formula",
    strategy: String.raw`這題用公式解時，算到判別式小於 \(0\) 就能判斷解的個數。`,
    hint: String.raw`先用 \(a = 2\)、\(b = -3\)、\(c = 4\) 算判別式。它的正負告訴你什麼？`,
    steps: [
      String.raw`\(D = (-3)^2 - 4 \times 2 \times 4 = 9 - 32 = -23\)。`,
      String.raw`判別式小於 \(0\)，公式中的平方根沒有實數值。`,
      "所以這題沒有實數解。"
    ],
    success: "答對了！判別式是負數，所以沒有實數解。"
  }
];

function normalizeAnswer(input) {
  return input.normalize("NFKC").replaceAll("−", "-").trim();
}

function parseRational(input) {
  const value = normalizeAnswer(input);
  const fraction = value.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
  if (fraction) {
    const numerator = BigInt(fraction[1]);
    const denominator = BigInt(fraction[2]);
    return denominator === 0n ? null : [numerator, denominator];
  }

  const decimal = value.match(/^([+-]?)(\d*)(?:\.(\d*))?$/);
  if (!decimal || !(decimal[2] || decimal[3])) return null;

  const [, sign, whole, places = ""] = decimal;
  const numerator = BigInt(whole + places);
  return [sign === "-" ? -numerator : numerator, 10n ** BigInt(places.length)];
}

function equalRationals([numerator, denominator], [expectedNumerator, expectedDenominator]) {
  return numerator * expectedDenominator === expectedNumerator * denominator;
}

const practiceCard = document.querySelector("#practice-card");
const form = document.querySelector("#answer-form");
const questionTitle = document.querySelector("#question-title");
const questionEquation = document.querySelector("#question-equation");
const questionNav = document.querySelector(".question-buttons");
const progress = document.querySelector("#progress");
const methodChoice = document.querySelector("#method-choice");
const methodSelect = document.querySelector("#method-select");
const countGroup = document.querySelector("#root-count-group");
const rootEntry = document.querySelector("#root-entry");
const firstLabel = document.querySelector("#first-label");
const secondEntry = document.querySelector("#second-entry");
const firstInput = document.querySelector("#root-first");
const secondInput = document.querySelector("#root-second");
const formulaEntry = document.querySelector("#formula-entry");
const formulaInputs = ["#formula-numerator", "#formula-radicand", "#formula-denominator"]
  .map((selector) => document.querySelector(selector));
const noRealEntry = document.querySelector("#no-real-entry");
const noRealInput = document.querySelector("#no-real-answer");
const feedback = document.querySelector("#feedback");
const hint = document.querySelector("#hint");
const solution = document.querySelector("#solution");
const hintButton = document.querySelector("#hint-button");
const solutionButton = document.querySelector("#solution-button");
const nextButton = document.querySelector("#next-button");
const drafts = questions.map(() => ({
  count: "2", first: "", second: "", method: "", formula: ["", "", ""], noReal: ""
}));
const solved = new Set();
let currentQuestion = 0;

const questionButtons = questions.map((_, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = index + 1;
  button.addEventListener("click", () => showQuestion(index));
  questionNav.append(button);
  return button;
});

function renderProgress() {
  progress.textContent = `已答對 ${solved.size} / ${questions.length} 題`;
  questionButtons.forEach((button, index) => {
    button.toggleAttribute("data-solved", solved.has(index));
    button.setAttribute("aria-label", `第 ${index + 1} 題，${questions[index].title}${solved.has(index) ? "，已答對" : ""}`);
    if (index === currentQuestion) {
      button.setAttribute("aria-current", "step");
    } else {
      button.removeAttribute("aria-current");
    }
  });
}

function usesFormulaEntry(question) {
  return Boolean(question.formula) && (!question.method || methodSelect.value === "formula");
}

function showAnswerFields(count) {
  const formulaMode = usesFormulaEntry(questions[currentQuestion]);
  countGroup.hidden = countGroup.disabled = formulaMode;
  rootEntry.hidden = formulaMode || count === "0";
  firstInput.disabled = rootEntry.hidden;
  secondEntry.hidden = rootEntry.hidden || count !== "2";
  secondInput.disabled = secondEntry.hidden;
  firstLabel.textContent = count === "1" ? "你的解" : "第一個解";
  formulaEntry.hidden = formulaEntry.disabled = !formulaMode;
  noRealEntry.hidden = noRealInput.disabled = !formulaMode && count !== "0";
}

function setReveal(panel, button, label, open) {
  panel.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
  button.textContent = `${open ? "收起" : "看"}${label}`;
}

function showQuestion(index, moveFocus = false) {
  currentQuestion = index;
  const question = questions[index];
  const draft = drafts[index];
  questionTitle.textContent = `第 ${index + 1} 題｜${question.title}`;
  setMathText(questionEquation, question.equation);
  methodChoice.hidden = !question.method;
  methodSelect.disabled = !question.method;
  methodSelect.value = draft.method;
  form.elements["root-count"].value = draft.count;
  firstInput.value = draft.first;
  secondInput.value = draft.second;
  formulaInputs.forEach((input, index) => { input.value = draft.formula[index]; });
  noRealInput.value = draft.noReal;
  showAnswerFields(draft.count);
  feedback.textContent = "";
  setMathText(document.querySelector("#hint-text"), question.hint);
  document.querySelector("#solution-steps").replaceChildren(...question.steps.map((step) => {
    const item = document.createElement("li");
    setMathText(item, step);
    return item;
  }));
  setReveal(hint, hintButton, "提示", false);
  setReveal(solution, solutionButton, "解析", false);
  nextButton.hidden = index === questions.length - 1;
  renderProgress();
  if (moveFocus) questionTitle.focus();
}

function showFeedback(message, tone = "retry") {
  feedback.dataset.tone = tone;
  setMathText(feedback, message);
}

form.addEventListener("input", () => {
  const count = form.elements["root-count"].value;
  drafts[currentQuestion] = {
    count, first: firstInput.value, second: secondInput.value, method: methodSelect.value,
    formula: formulaInputs.map((input) => input.value), noReal: noRealInput.value
  };
  showAnswerFields(count);
  feedback.textContent = "";
});

function checkNoRealAnswer(question) {
  if (normalizeAnswer(noRealInput.value) !== "無解") {
    showFeedback("如果這題沒有實數解，請輸入「無解」。");
    noRealInput.focus();
    return false;
  }
  if (question.roots?.length === 0) return true;
  showFeedback("再算算看，這題有實數解。可以先看提示。");
  return false;
}

function checkFormulaAnswer([a, b, c]) {
  const values = formulaInputs.map((input) => normalizeAnswer(input.value));
  const invalidIndex = values.findIndex((value) => !/^[+-]?\d+$/.test(value));
  if (invalidIndex !== -1) {
    showFeedback("請在三個欄位填入整數。如果沒有實數解，請在下方輸入「無解」。");
    formulaInputs[invalidIndex].focus();
    return false;
  }

  const [numerator, radicand, denominator] = values.map((value) => BigInt(value));
  if (denominator === 0n) {
    showFeedback("分母不能是零。再確認公式分母是二次項係數的兩倍。");
    formulaInputs[2].focus();
    return false;
  }
  if (radicand < 0n) {
    showFeedback("根號內是負數時沒有實數解，請在下方輸入「無解」。");
    noRealInput.focus();
    return false;
  }

  const discriminant = b * b - 4n * a * c;
  const twiceA = 2n * a;
  // The two roots are determined by their midpoint and squared distance from it.
  if (twiceA * numerator === -b * denominator &&
      twiceA ** 2n * radicand === discriminant * denominator ** 2n) return true;

  showFeedback("再核對分子、根號內的值和分母。可以看提示後再試。");
  return false;
}

function checkRootAnswer(question, count) {
  const answerInputs = [firstInput, secondInput].slice(0, count);
  const guesses = answerInputs.map((input) => parseRational(input.value));
  const invalidIndex = guesses.findIndex((guess) => guess === null);
  if (invalidIndex !== -1) {
    showFeedback(String.raw`請填入有效的答案，例如 \(-2\)、\(3/4\) 或 \(0.5\)。分母不能是 \(0\)。`);
    answerInputs[invalidIndex].focus();
    return false;
  }

  if (count !== question.roots.length) {
    showFeedback("再想想實數解有幾個。可以看提示，算一算或驗算後再試。");
    return false;
  }

  const expected = [...question.roots];
  for (const guess of guesses) {
    const match = expected.findIndex((root) => equalRationals(guess, root));
    if (match === -1) {
      showFeedback("再試一次！把每個答案代入原式，看看左式是否都等於 0。");
      return false;
    }
    expected.splice(match, 1);
  }
  return true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = questions[currentQuestion];
  if (question.method && !methodSelect.value) {
    showFeedback("先選一種你會試的解法，再檢查答案。");
    methodSelect.focus();
    return;
  }

  const count = Number(form.elements["root-count"].value);
  let correct;
  if (!noRealEntry.hidden && (normalizeAnswer(noRealInput.value) || !usesFormulaEntry(question))) {
    correct = checkNoRealAnswer(question);
  } else if (usesFormulaEntry(question)) {
    correct = checkFormulaAnswer(question.formula);
  } else {
    correct = checkRootAnswer(question, count);
  }
  if (!correct) return;

  solved.add(currentQuestion);
  renderProgress();
  let message = question.success;
  if (question.method) {
    const methodFeedback = methodSelect.value === question.method ? "你選的方法很合適。" : "";
    message += ` ${methodFeedback}${question.strategy}`;
  }
  if (solved.size === questions.length) message += " 全部答對了！";
  showFeedback(message, "success");
});

hintButton.addEventListener("click", () => setReveal(hint, hintButton, "提示", hint.hidden));
solutionButton.addEventListener("click", () => setReveal(solution, solutionButton, "解析", solution.hidden));
nextButton.addEventListener("click", () => showQuestion(currentQuestion + 1, true));
document.querySelectorAll(".practice-link").forEach((link) => {
  link.addEventListener("click", () => showQuestion(Number(link.dataset.question)));
});

renderMathInElement(document.body, mathOptions);
showQuestion(0);
practiceCard.hidden = false;

const graph = document.querySelector("#root-graph");
const context = graph.getContext("2d");
if (context) {
  context.scale(2, 2);
  const width = graph.width / 2;
  const height = graph.height / 2;
  const x = (value) => 32 + 83 * value;
  const y = (value) => 190 - 43 * value;

  function line(startX, startY, endX, endY, color) {
    context.strokeStyle = color;
    context.beginPath();
    context.moveTo(startX, startY);
    context.lineTo(endX, endY);
    context.stroke();
  }

  function graphLabel(tex, left, top, isRoot = false) {
    const label = document.createElement("span");
    label.className = isRoot ? "graph-label root" : "graph-label";
    label.setAttribute("aria-hidden", "true");
    label.style.left = `${100 * left / width}%`;
    label.style.top = `${100 * top / height}%`;
    katex.render(tex, label, mathOptions);
    graph.parentElement.append(label);
  }

  context.lineWidth = 1;
  for (let column = 0; column <= 5; column++) line(x(column), 15, x(column), height - 19, "#443a5b");
  for (let row = -1; row <= 4; row++) line(12, y(row), width - 14, y(row), "#443a5b");
  line(12, y(0), width - 14, y(0), "#a394bf");
  line(x(0), 15, x(0), height - 19, "#a394bf");

  graphLabel("x", width - 23, y(0) - 15);
  graphLabel("y", x(0) + 14, 19);
  graphLabel("0", x(0) - 12, y(0) + 19);

  context.strokeStyle = "#d1b2ff";
  context.lineWidth = 4;
  context.lineCap = "round";
  context.beginPath();
  for (let value = 0.43; value <= 4.58; value += 0.025) {
    const ordinate = value * value - 5 * value + 6;
    context.lineTo(x(value), y(ordinate));
  }
  context.stroke();

  for (const root of [2, 3]) {
    context.fillStyle = "#efdbaa";
    context.beginPath();
    context.arc(x(root), y(0), 6, 0, 2 * Math.PI);
    context.fill();
    graphLabel(String(root), x(root), y(0) + 24, true);
  }
}
