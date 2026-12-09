import { useCallback, useEffect, useState } from 'react';
import { evaluateScientificExpression, formatCalcNumber } from '../lib/scientificCalculator.js';
import { Icon } from './Icon.jsx';

const EXPRESSION_END_OP = /[+\-*/^(%]$/;

export function ScientificCalculator({ onClose, onInsertResult, canInsertNat = false }) {
  const [expression, setExpression] = useState('');
  const [display, setDisplay] = useState('0');
  const [angleUnit, setAngleUnit] = useState('DEG');
  const [inverseMode, setInverseMode] = useState(false);
  const [memory, setMemory] = useState(null);
  const [lastAns, setLastAns] = useState('0');
  const [evaluated, setEvaluated] = useState(false);
  const [copied, setCopied] = useState(false);

  const hasError = display === 'Error';

  const resetAll = useCallback(() => {
    setExpression('');
    setDisplay('0');
    setEvaluated(false);
  }, []);

  const clearEntry = useCallback(() => {
    if (evaluated || hasError) {
      resetAll();
      return;
    }
    setExpression((prev) => {
      const next = prev.slice(0, -1);
      setDisplay(next || '0');
      return next;
    });
  }, [evaluated, hasError, resetAll]);

  const appendToken = useCallback((token, isOperator = false) => {
    setCopied(false);
    if (hasError) {
      setExpression(isOperator ? '' : token);
      setDisplay(isOperator ? '0' : token);
      setEvaluated(false);
      return;
    }

    if (evaluated) {
      if (isOperator) {
        const next = `${display}${token}`;
        setExpression(next);
        setDisplay(next);
        setEvaluated(false);
        return;
      }
      const initial = token === '.' ? '0.' : token;
      setExpression(initial);
      setDisplay(initial);
      setEvaluated(false);
      return;
    }

    setExpression((prev) => {
      let base = prev;
      if (isOperator) {
        if (!base) base = '0';
        else if (EXPRESSION_END_OP.test(base) && token !== '(' && token !== '-') {
          base = base.slice(0, -1);
        }
      } else if (token === '.' && /(^|[+\-*/^(%])\d*\.\d*$/.test(base)) {
        return prev;
      } else if (token === '.' && (!base || EXPRESSION_END_OP.test(base))) {
        base += '0';
      }
      const next = `${base}${token}`;
      setDisplay(next);
      return next;
    });
  }, [display, evaluated, hasError]);

  const evaluateCurrent = useCallback((overrideExpr = null) => {
    const target = overrideExpr ?? expression;
    if (!target.trim()) return;
    try {
      const result = evaluateScientificExpression(target, angleUnit);
      const formatted = formatCalcNumber(result);
      setExpression(target);
      setDisplay(formatted);
      if (formatted !== 'Error') {
        setLastAns(formatted);
      }
      setEvaluated(true);
    } catch {
      setDisplay('Error');
      setEvaluated(true);
    }
  }, [angleUnit, expression]);

  const applyFunc = useCallback((fnName, displayPrefix = `${fnName}(`) => {
    setCopied(false);
    if (evaluated && !hasError) {
      const nextExpr = `${fnName}(${display})`;
      evaluateCurrent(nextExpr);
      return;
    }
    const base = hasError ? '' : expression;
    const next = `${base}${displayPrefix}`;
    setExpression(next);
    setDisplay(next);
    setEvaluated(false);
  }, [display, evaluateCurrent, evaluated, expression, hasError]);

  const toggleSign = useCallback(() => {
    if (hasError) return;
    if (evaluated || !expression) {
      const numeric = Number(display);
      if (!Number.isFinite(numeric)) return;
      const next = formatCalcNumber(-numeric);
      setDisplay(next);
      setExpression(next);
      return;
    }
    if (expression.startsWith('-')) {
      const next = expression.slice(1);
      setExpression(next);
      setDisplay(next || '0');
    } else {
      const next = `-(${expression})`;
      setExpression(next);
      setDisplay(next);
    }
  }, [display, evaluated, expression, hasError]);

  const applyReciprocal = useCallback(() => {
    if (hasError) return;
    if (evaluated && !hasError) {
      evaluateCurrent(`1/(${display})`);
      return;
    }
    if (!expression) {
      setExpression('1/(');
      setDisplay('1/(');
      return;
    }
    evaluateCurrent(`1/(${expression})`);
  }, [display, evaluateCurrent, evaluated, expression, hasError]);

  const applyPowerSuffix = useCallback((suffix) => {
    if (hasError) return;
    if (evaluated) {
      evaluateCurrent(`(${display})${suffix}`);
      return;
    }
    const base = expression || display;
    const next = `${base}${suffix}`;
    setExpression(next);
    setDisplay(next);
  }, [display, evaluateCurrent, evaluated, expression, hasError]);

  const readNumericDisplay = () => {
    if (hasError) return null;
    if (evaluated) {
      const val = Number(display);
      return Number.isFinite(val) ? val : null;
    }
    try {
      const val = evaluateScientificExpression(expression || display, angleUnit);
      return Number.isFinite(val) ? val : null;
    } catch {
      return null;
    }
  };

  const handleMemory = (action) => {
    if (action === 'MC') {
      setMemory(null);
      return;
    }
    if (action === 'MR') {
      if (memory === null) return;
      appendToken(formatCalcNumber(memory), false);
      return;
    }
    const currentVal = readNumericDisplay();
    if (currentVal === null) return;
    if (action === 'MS') setMemory(currentVal);
    if (action === 'M+') setMemory((prev) => (prev ?? 0) + currentVal);
    if (action === 'M-') setMemory((prev) => (prev ?? 0) - currentVal);
  };

  const handleCopy = async () => {
    if (hasError) return;
    try {
      await navigator.clipboard?.writeText(display);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  const handleKeyDown = useCallback((event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const { key } = event;
    if (/^[0-9.]$/.test(key)) {
      event.preventDefault();
      appendToken(key, false);
    } else if ('+-*/^%()'.includes(key)) {
      event.preventDefault();
      appendToken(key, key !== '(');
    } else if (key === 'Enter' || key === '=') {
      event.preventDefault();
      evaluateCurrent();
    } else if (key === 'Backspace') {
      event.preventDefault();
      clearEntry();
    } else if (key === 'Escape') {
      event.preventDefault();
      onClose?.();
    }
  }, [appendToken, clearEntry, evaluateCurrent, onClose]);

  useEffect(() => {
    if (copied) return undefined;
    return undefined;
  }, [copied]);

  return (
    <section
      className="sci-calc-panel"
      role="region"
      aria-label="GATE Scientific Calculator"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
    >
      <div className="sci-calc-header">
        <span className="sci-calc-title">
          <Icon name="calculator" size={14} /> Scientific Calculator
        </span>
        <div className="sci-calc-badges">
          <button
            type="button"
            className={`sci-mode-chip ${angleUnit === 'DEG' ? 'active' : ''}`}
            onClick={() => setAngleUnit((unit) => (unit === 'DEG' ? 'RAD' : 'DEG'))}
            aria-label={`Angle unit ${angleUnit}, click to switch`}
          >
            {angleUnit}
          </button>
          <button
            type="button"
            className={`sci-mode-chip ${inverseMode ? 'active' : ''}`}
            onClick={() => setInverseMode((value) => !value)}
            aria-pressed={inverseMode}
          >
            INV
          </button>
          {memory !== null && <span className="sci-mem-flag" title={`Memory: ${formatCalcNumber(memory)}`}>M</span>}
          <button type="button" className="icon-action sci-calc-close" onClick={onClose} aria-label="Close calculator">
            <Icon name="close" size={14} />
          </button>
        </div>
      </div>

      <div className="sci-calc-screen" aria-live="polite">
        <div className="sci-calc-expr">{expression || '\u00A0'}</div>
        <div className="sci-calc-output" data-testid="sci-calc-output">{display}</div>
      </div>

      <div className="sci-calc-actions-bar">
        <button type="button" className="sci-util-btn" onClick={handleCopy} disabled={hasError}>
          {copied ? 'Copied' : 'Copy'}
        </button>
        {canInsertNat && (
          <button
            type="button"
            className="sci-util-btn sci-insert-btn"
            disabled={hasError || Number.isNaN(Number(display))}
            onClick={() => onInsertResult?.(display)}
          >
            Use in NAT answer
          </button>
        )}
      </div>

      <div className="sci-calc-mem-row">
        {['MC', 'MR', 'MS', 'M+', 'M-'].map((item) => (
          <button
            key={item}
            type="button"
            className="sci-key sci-key-mem"
            disabled={(item === 'MC' || item === 'MR') && memory === null}
            onClick={() => handleMemory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="sci-calc-grid">
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc(inverseMode ? 'asin' : 'sin')}>
          {inverseMode ? 'sin⁻¹' : 'sin'}
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc(inverseMode ? 'acos' : 'cos')}>
          {inverseMode ? 'cos⁻¹' : 'cos'}
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc(inverseMode ? 'atan' : 'tan')}>
          {inverseMode ? 'tan⁻¹' : 'tan'}
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc(inverseMode ? 'asinh' : 'sinh')}>
          {inverseMode ? 'sinh⁻¹' : 'sinh'}
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc(inverseMode ? 'acosh' : 'cosh')}>
          {inverseMode ? 'cosh⁻¹' : 'cosh'}
        </button>

        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc(inverseMode ? 'atanh' : 'tanh')}>
          {inverseMode ? 'tanh⁻¹' : 'tanh'}
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyPowerSuffix('^2')}>
          x²
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyPowerSuffix('^3')}>
          x³
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => appendToken('^', true)}>
          xʸ
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc(inverseMode ? 'sqrt' : 'cbrt', inverseMode ? 'sqrt(' : 'cbrt(')}>
          {inverseMode ? '√x' : '∛x'}
        </button>

        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc(inverseMode ? 'pow10' : 'log')}>
          {inverseMode ? '10ˣ' : 'log'}
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc(inverseMode ? 'exp' : 'ln')}>
          {inverseMode ? 'eˣ' : 'ln'}
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc('log2')}>
          log₂
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={applyReciprocal}>
          1/x
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyPowerSuffix('!')}>
          n!
        </button>

        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc('sqrt')}>
          √x
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => applyFunc('abs')}>
          |x|
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => appendToken('(', false)}>
          (
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => appendToken(')', false)}>
          )
        </button>
        <button type="button" className="sci-key sci-key-fn" onClick={() => appendToken('%', true)}>
          Mod
        </button>

        <button type="button" className="sci-key" onClick={() => appendToken('7', false)}>7</button>
        <button type="button" className="sci-key" onClick={() => appendToken('8', false)}>8</button>
        <button type="button" className="sci-key" onClick={() => appendToken('9', false)}>9</button>
        <button type="button" className="sci-key sci-key-op" onClick={clearEntry} aria-label="Backspace">⌫</button>
        <button type="button" className="sci-key sci-key-clear" onClick={resetAll}>C</button>

        <button type="button" className="sci-key" onClick={() => appendToken('4', false)}>4</button>
        <button type="button" className="sci-key" onClick={() => appendToken('5', false)}>5</button>
        <button type="button" className="sci-key" onClick={() => appendToken('6', false)}>6</button>
        <button type="button" className="sci-key sci-key-op" onClick={() => appendToken('*', true)}>×</button>
        <button type="button" className="sci-key sci-key-op" onClick={() => appendToken('/', true)}>÷</button>

        <button type="button" className="sci-key" onClick={() => appendToken('1', false)}>1</button>
        <button type="button" className="sci-key" onClick={() => appendToken('2', false)}>2</button>
        <button type="button" className="sci-key" onClick={() => appendToken('3', false)}>3</button>
        <button type="button" className="sci-key sci-key-op" onClick={() => appendToken('+', true)}>+</button>
        <button type="button" className="sci-key sci-key-op" onClick={() => appendToken('-', true)}>−</button>

        <button type="button" className="sci-key sci-key-fn" onClick={() => appendToken('π', false)}>π</button>
        <button type="button" className="sci-key" onClick={() => appendToken('0', false)}>0</button>
        <button type="button" className="sci-key" onClick={() => appendToken('.', false)}>.</button>
        <button type="button" className="sci-key sci-key-fn" onClick={toggleSign}>±</button>
        <button type="button" className="sci-key sci-key-eq" onClick={() => evaluateCurrent()}>=</button>

        <button type="button" className="sci-key sci-key-fn" onClick={() => appendToken('e', false)}>e</button>
        <button type="button" className="sci-key sci-key-fn sci-key-wide" onClick={() => appendToken('*10^', true)}>×10ˣ</button>
        <button type="button" className="sci-key sci-key-fn sci-key-wide" onClick={() => appendToken(lastAns, false)}>Ans</button>
      </div>
    </section>
  );
}
