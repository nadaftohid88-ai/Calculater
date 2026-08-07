const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let expr = '0';

function updateDisplay() {
  display.textContent = expr;
}

function clearAll() {
  expr = '0';
  updateDisplay();
}

function backspace() {
  if (expr.length === 1 || (expr.length === 2 && expr.startsWith('-'))) {
    expr = '0';
  } else {
    expr = expr.slice(0, -1);
  }
  updateDisplay();
}

function appendNumber(n) {
  if (expr === '0' && n !== '.') {
    expr = n;
  } else {
    expr += n;
  }
  updateDisplay();
}

function appendOperator(op) {
  // If last char is operator, replace it (allow negative sign after operator)
  if (/[+\-×÷]$/.test(expr)) {
    expr = expr.replace(/[+\-×÷]$/, op);
  } else {
    expr += op;
  }
  updateDisplay();
}

function appendDecimal() {
  // Prevent multiple decimals in the current number
  const parts = expr.split(/[+\-×÷]/);
  const last = parts[parts.length - 1];
  if (!last.includes('.')) {
    expr += '.';
    updateDisplay();
  }
}

function evaluateExpr() {
  // Replace display operators with JS operators
  let safe = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  // Remove trailing operator or dot
  safe = safe.replace(/[+\-*/.]$/, '');
  try {
    // Use Function instead of eval for slight safety improvement
    const result = Function('"use strict"; return (' + safe + ')')();
    expr = (Number.isFinite(result) ? String(result) : 'Error');
  } catch (e) {
    expr = 'Error';
  }
  updateDisplay();
}

// Button clicks
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const v = btn.dataset.value;
    const action = btn.dataset.action;

    if (action === 'clear') { clearAll(); return; }
    if (action === 'back') { backspace(); return; }
    if (action === 'equals') { evaluateExpr(); return; }

    if (btn.classList.contains('num')) {
      if (v === '.') appendDecimal();
      else appendNumber(v);
      return;
    }

    if (btn.classList.contains('op')) {
      appendOperator(v);
      return;
    }
  });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9')) {
    appendNumber(e.key);
    return;
  }

  if (e.key === '.' || e.key === ',') { appendDecimal(); return; }

  if (e.key === 'Enter' || e.key === '=') { evaluateExpr(); return; }

  if (e.key === 'Backspace') { backspace(); return; }
  if (e.key === 'Escape') { clearAll(); return; }

  if (e.key === '+' || e.key === '-') { appendOperator(e.key); return; }
  if (e.key === '*') { appendOperator('×'); return; }
  if (e.key === '/') { appendOperator('÷'); return; }
});
