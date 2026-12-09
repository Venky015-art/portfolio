import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SUBJECT_TEST_SET_COUNT } from '../data/study';
import { generateMockQuestionSet } from '../data/mockTests';
import { Icon } from './Icon';
import { EASE_OUT_EXPO, SPRING_SNAPPY } from './MotionPrimitives';
import { ScientificCalculator } from './ScientificCalculator';

function Eyebrow({ children, as = 'span' }) {
  const Tag = as;
  return <Tag className="eyebrow">{children}</Tag>;
}

function hasResponse(question, response) {
  if (response === undefined || response === null) return false;
  if (question.type === 'MSQ') return Array.isArray(response) && response.length > 0;
  if (question.type === 'NAT') return String(response).trim() !== '';
  return true;
}

function isCorrectAnswer(question, response) {
  if (!hasResponse(question, response)) return false;
  if (question.type === 'MSQ') {
    return Array.isArray(response)
      && response.length === question.answer.length
      && response.every((choice) => question.answer.includes(choice));
  }
  if (question.type === 'NAT') {
    const value = Number(response);
    return Number.isFinite(value) && Math.abs(value - question.answer) <= (question.tolerance ?? 0);
  }
  return response === question.answer;
}

export function TestModal({ modal, saved, userSeed = 'guest', onClose, onDone }) {
  const hasExplicitSet = Number.isFinite(Number(modal.setNumber)) && modal.setNumber !== null;
  const sequence = hasExplicitSet ? Number(modal.setNumber) - 1 : (saved.mockSetSequence || 0);
  const generated = useMemo(() => generateMockQuestionSet(modal.test, {
    sequence,
    setNumber: hasExplicitSet ? Number(modal.setNumber) : null,
    userSeed,
  }), [modal.test, sequence, hasExplicitSet, modal.setNumber, userSeed]);
  const testQuestions = modal.questions || generated.questions;
  const total = testQuestions.length;
  const full = generated.fullLength && !modal.questions;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState([]);
  const [visited, setVisited] = useState([0]);
  const [elapsed, setElapsed] = useState(0);
  const [remaining, setRemaining] = useState(full ? 3 * 60 * 60 : 20 * 60);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const submittedRef = useRef(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setElapsed((time) => time + 1);
      setRemaining((time) => Math.max(0, time - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    setVisited((items) => items.includes(index) ? items : [...items, index]);
  }, [index]);

  const timeLabel = full
    ? `${String(Math.floor(remaining / 3600)).padStart(2, '0')}:${String(Math.floor((remaining % 3600) / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`
    : `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
  const current = testQuestions[index];
  const currentResponse = answers[current.id];
  const currentType = current.type || 'MCQ';

  const submit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const review = testQuestions.map((question) => {
      const response = answers[question.id];
      const answered = hasResponse(question, response);
      return {
        question: question.question,
        type: question.type || 'MCQ',
        subject: question.subject,
        topic: question.topic,
        options: question.options || [],
        response: answered ? response : null,
        answer: question.answer,
        correct: answered && isCorrectAnswer(question, response),
        solution: question.solution,
        marks: question.marks,
        answered,
      };
    });
    const attempted = review.filter((item) => item.answered);
    const correct = attempted.filter((item) => item.correct).length;
    const wrong = attempted.length - correct;
    const weakTopics = [...new Set(attempted.filter((item) => !item.correct).map((item) => item.topic))];
    const maxMarks = testQuestions.reduce((sum, question) => sum + question.marks, 0);
    const netMarks = attempted.reduce((sum, item) => {
      if (item.correct) return sum + item.marks;
      if (item.type !== 'MCQ') return sum;
      return sum - (item.marks === 1 ? 1 / 3 : 2 / 3);
    }, 0);
    onDone({
      name: modal.test,
      score: attempted.length ? Math.round((correct / attempted.length) * 100) : 0,
      correct,
      wrong,
      attempted: attempted.length,
      total,
      duration: `${Math.floor(elapsed / 60)}m ${elapsed % 60}s`,
      timePerQuestion: attempted.length ? Math.round(elapsed / attempted.length) : 0,
      weakTopics,
      netMarks: Number(netMarks.toFixed(2)),
      maxMarks,
      date: new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' }).format(new Date()),
      setNumber: generated.setNumber || (sequence + 1),
      subjectId: modal.subjectId || null,
      questionIds: testQuestions.map((item) => item.id),
      review,
      preview: true,
    });
  };

  useEffect(() => {
    if (remaining === 0) submit();
  }, [remaining]);

  const toggleReview = () => {
    setMarkedForReview((items) => items.includes(current.id)
      ? items.filter((item) => item !== current.id)
      : [...items, current.id]);
  };

  const answerQuestion = (optionIndex) => {
    if (currentType !== 'MSQ') {
      setAnswers((value) => ({ ...value, [current.id]: optionIndex }));
      return;
    }
    setAnswers((value) => {
      const selected = Array.isArray(value[current.id]) ? value[current.id] : [];
      return {
        ...value,
        [current.id]: selected.includes(optionIndex)
          ? selected.filter((item) => item !== optionIndex)
          : [...selected, optionIndex],
      };
    });
  };

  const answeredCount = useMemo(
    () => testQuestions.filter((question) => hasResponse(question, answers[question.id])).length,
    [testQuestions, answers],
  );

  return <div className="modal-backdrop test-backdrop"><section className="modal test-modal" role="dialog" aria-modal="true" aria-labelledby="test-title">
    <header className="test-topbar"><div><span className="modal-brand"><i><Icon name="book" size={13} /></i> GATE ECE PRACTICE</span><h2 id="test-title">{modal.test}</h2><small className="mock-origin">{generated.setCount ? `20 PYQ SETS · SET ${generated.setNumber} OF ${generated.setCount}` : `SHARED PYQ POOL · SET ${generated.setNumber}`}</small></div><button type="button" className={`button button-outline test-calc-toggle ${calculatorOpen ? 'is-active' : ''}`} aria-expanded={calculatorOpen} aria-label={calculatorOpen ? 'Hide scientific calculator' : 'Open scientific calculator'} onClick={() => setCalculatorOpen((open) => !open)}><Icon name="calculator" size={14} /><span>Calculator</span></button><span className="test-live-time"><Icon name="timer" size={15}/>{timeLabel}</span><button type="button" className="button button-outline test-submit-top" onClick={()=>setConfirmSubmit(true)}>Submit test</button><button className="icon-action" onClick={()=>setConfirmExit(true)} aria-label="Exit test"><Icon name="close"/></button></header>
    <div className="test-progress-line"><i style={{width:`${(index+1)/total*100}%`}}/></div>
    {calculatorOpen && (
      <div className="test-calc-drawer">
        <ScientificCalculator
          canInsertNat={currentType === 'NAT'}
          onClose={() => setCalculatorOpen(false)}
          onInsertResult={(value) => setAnswers((prev) => ({ ...prev, [current.id]: value }))}
        />
      </div>
    )}
    <div className="test-body"><aside className="test-question-nav"><span>QUESTION PALETTE</span><div>{testQuestions.map((question,num)=>{ const answered=hasResponse(question,answers[question.id]); return <button key={question.id} className={`${num===index?'current':''} ${answered?'answered':''} ${markedForReview.includes(question.id)?'marked':''} ${visited.includes(num)?'':'not-visited'}`} aria-label={`Question ${num+1}${answered?', answered':''}${markedForReview.includes(question.id)?', marked for review':''}`} onClick={()=>setIndex(num)}>{num+1}</button>; })}</div><p><i className="palette-answered"/> Answered</p><p><i className="palette-marked"/> Marked for review</p><p><i className="palette-not-visited"/> Not visited</p><span className="negative-note"><Icon name="bolt" size={13}/> MCQ only: −⅓ / −⅔</span></aside>
      <article className="test-question">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            className="test-question-stage"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          >
            <div className="test-question-meta"><span>QUESTION {String(index+1).padStart(2,'0')} OF {total} · {currentType} · {(current.source || 'GATE ECE PYQ').toUpperCase()}</span><span>{current.subject.toUpperCase()} · {current.marks} MARK{current.marks===1?'':'S'}</span></div><h3>{current.question}</h3>
            {currentType === 'NAT'
              ? <label className="nat-answer-field">Numerical answer<input type="number" step="any" value={currentResponse ?? ''} onChange={(event)=>setAnswers((value)=>({...value,[current.id]:event.target.value}))} aria-label="Numerical answer"/></label>
              : <><p className="answer-instruction">{currentType === 'MSQ' ? 'Select all correct options.' : 'Select one option.'}</p><div className={`test-answer-options ${currentType==='MSQ'?'multi-select':''}`}>{current.options.map((option,optionIndex)=>{ const selected=currentType==='MSQ' ? Array.isArray(currentResponse)&&currentResponse.includes(optionIndex) : currentResponse===optionIndex; return <motion.button whileTap={{ scale: 0.985 }} transition={SPRING_SNAPPY} key={optionIndex} className={selected?'selected':''} aria-pressed={selected} onClick={()=>answerQuestion(optionIndex)}><span>{String.fromCharCode(65+optionIndex)}</span>{option}</motion.button>; })}</div></>}
          </motion.div>
        </AnimatePresence>
        <div className="test-answer-actions"><button className={`text-link ${markedForReview.includes(current.id)?'is-review-marked':''}`} onClick={toggleReview}>{markedForReview.includes(current.id)?'Remove review mark':'Mark for review'}</button><button className="text-link" onClick={()=>setAnswers((value)=>{const next={...value};delete next[current.id];return next;})} disabled={!hasResponse(current,currentResponse)}>Clear response</button></div>
        <div className="test-bottom-controls"><motion.button whileTap={{ scale: 0.97 }} transition={SPRING_SNAPPY} className="button button-outline" onClick={()=>setIndex((value)=>Math.max(0,value-1))} disabled={index===0}>Previous</motion.button><motion.button whileTap={{ scale: 0.97 }} transition={SPRING_SNAPPY} className="button button-primary" onClick={()=>{if(index+1>=total){setConfirmSubmit(true);}else setIndex((value)=>value+1);}}>{index+1>=total?'Submit mock':'Save & next'} <Icon name="arrow" size={14}/></motion.button></div>
      </article>
    </div>
    <footer className="test-modal-footer">100% previous GATE ECE &amp; GA questions · {total} unique questions.</footer>
    {confirmSubmit&&<div className="confirm-overlay"><div><Eyebrow>READY TO FINISH?</Eyebrow><h3>Submit your test?</h3><p>{answeredCount} of {total} questions answered. Your result and question review will be saved on this device.</p><div><button className="button button-outline" onClick={()=>setConfirmSubmit(false)}>Keep going</button><button className="button button-primary" onClick={submit}>Submit test <Icon name="check" size={14}/></button></div></div></div>}
    {confirmExit&&<div className="confirm-overlay"><div><Eyebrow>LEAVE PRACTICE TEST?</Eyebrow><h3>Exit without submitting?</h3><p>You have answered {answeredCount} of {total} questions. Exiting now discards this in-progress attempt.</p><div><button className="button button-outline" onClick={()=>setConfirmExit(false)}>Keep going</button><button className="button button-primary" onClick={onClose}>Exit test</button></div></div></div>}
  </section></div>;
}

export function ResultModal({ result, onClose, onNextTest }) {
  const answerText = (item, response) => {
    if (response === null || response === undefined) return 'Not answered';
    if (item.type === 'NAT') return String(response);
    if (item.type === 'MSQ') return response.map((choice) => `${String.fromCharCode(65 + choice)}. ${item.options[choice]}`).join('; ');
    return item.options[response] ?? 'No valid response';
  };
  return <div className="modal-backdrop"><section className="modal result-modal" role="dialog" aria-modal="true" aria-labelledby="result-title"><div className="modal-top"><span className="modal-brand"><i><Icon name="check" size={13} /></i> TEST COMPLETE · {result.date.toUpperCase()}</span><button className="icon-action" onClick={onClose} aria-label="Close"><Icon name="close"/></button></div><div className="result-body"><div className="result-score-ring" style={{'--score':`${result.score}%`}}><div><strong>{result.score}<small>%</small></strong><span>ACCURACY</span></div></div><Eyebrow>NICE WORK · {result.name.toUpperCase()}</Eyebrow><h2 id="result-title">Every attempt is progress.</h2><p className="result-description">You answered {result.attempted} of {result.total} questions in {result.duration}.</p><div className="result-metrics"><div><strong>{result.correct}</strong><span>Correct</span></div><div><strong>{result.wrong}</strong><span>Review</span></div><div><strong>{result.netMarks}/{result.maxMarks}</strong><span>Net marks</span></div><div><strong>{result.timePerQuestion}s</strong><span>Avg. / question</span></div></div><div className="result-review"><div><Eyebrow>YOUR REVIEW LIST</Eyebrow><span className="local-only-label">PREVIOUS GATE QUESTIONS</span></div>{result.weakTopics?.length?result.weakTopics.map((topic)=><span className="review-topic" key={topic}><Icon name="book" size={13}/>{topic}<Icon name="arrow" size={12}/></span>):<p>You got every attempted question right. Try another subject or set to keep practising.</p>}</div>{result.review?.length>0&&<section className="question-review-list"><h3>Question-by-question review</h3>{result.review.map((item,index)=><details className={`result-question-review ${item.answered?(item.correct?'is-correct':'is-incorrect'):'is-unanswered'}`} key={`${index}-${item.topic}`}><summary><span>Q{index+1} · {item.type} · {item.topic}</span><strong>{item.answered?(item.correct?'Correct':'Incorrect'):'Unanswered'}</strong></summary><p>{item.question}</p><small>Your answer: {answerText(item,item.response)}</small><small>Correct answer: {answerText(item,item.answer)}</small><p className="review-explanation">{item.solution}</p></details>)}</section>}<p className="result-footnote">All questions are drawn from previous GATE ECE &amp; GA papers; open PYQ Explorer for full 2007–2026 PDFs.</p></div><div className="modal-footer"><span className="local-only-label">SAVED ON THIS DEVICE</span><div className="result-actions"><button className="button button-outline" onClick={onClose}>Back to study hub</button><button className="button button-primary" onClick={()=>onNextTest(result)}>Generate next set <Icon name="arrow" size={14}/></button></div></div></section></div>;
}
