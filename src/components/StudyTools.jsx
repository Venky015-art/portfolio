import { Children, Fragment, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { formulaEntries } from '../data/formulas.js';
import { subjects } from '../data/study.js';
import { formatTutorMath, parseTutorMarkdown, tokenizeTutorInline } from '../lib/tutorMarkdown.js';
import { Icon } from './Icon.jsx';
import { EASE_OUT_EXPO, MotionAccordion, SPRING_SNAPPY } from './MotionPrimitives.jsx';

function formatLabel(value) {
  return String(value)
    .toLocaleLowerCase('en')
    .replace(/(^|[.!?]\s+|[·:]\s+)([a-z])/g, (_, prefix, letter) => `${prefix}${letter.toUpperCase()}`)
    .replace(/\b(gate|ece|ai|pyq|mcq|msq|nat|pdf|air|nptel|iit|ec|em|ss|dc|ac|fft)\b/gi, (word) => word.toUpperCase());
}

function Eyebrow({ as: Element = 'span', children }) {
  const label = Children.map(children, (child) => typeof child === 'string' ? formatLabel(child) : child);
  return <Element className="eyebrow">{label}</Element>;
}

function PageHeading({ eyebrow, title, copy, action }) {
  return <div className="page-heading"><div><Eyebrow as="p">{eyebrow}</Eyebrow><h1>{title}</h1>{copy && <p className="heading-copy">{copy}</p>}</div>{action}</div>;
}

function EmptyState({ title, copy }) {
  return <div className="empty-state"><h3>{title}</h3><p>{copy}</p></div>;
}

function TutorInline({ text }) {
  return tokenizeTutorInline(text).map((token, index) => {
    if (token.type === 'math') return <span className="tutor-math" role="math" key={index}>{formatTutorMath(token.value)}</span>;
    if (token.type === 'strong') return <strong key={index}>{token.value}</strong>;
    if (token.type === 'emphasis') return <em key={index}>{token.value}</em>;
    if (token.type === 'code') return <code key={index}>{token.value}</code>;
    return token.value;
  });
}

function TutorAnswer({ content }) {
  return <div className="tutor-answer">{parseTutorMarkdown(content).map((block, index) => {
    if (block.type === 'heading') {
      const Heading = `h${Math.min(block.level + 2, 6)}`;
      return <Heading key={index}><TutorInline text={block.value}/></Heading>;
    }
    if (block.type === 'unordered-list' || block.type === 'ordered-list') {
      const List = block.type === 'ordered-list' ? 'ol' : 'ul';
      return <List key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}><TutorInline text={item}/></li>)}</List>;
    }
    if (block.type === 'blockquote') {
      return <blockquote key={index}>{block.lines.map((line, lineIndex) => <Fragment key={lineIndex}>{lineIndex > 0 && <br/>}<TutorInline text={line}/></Fragment>)}</blockquote>;
    }
    if (block.type === 'math-block') return <div className="tutor-math-block" role="math" key={index}>{formatTutorMath(block.value)}</div>;
    if (block.type === 'code-block') return <pre key={index}><code>{block.value}</code></pre>;
    return <p key={index}>{block.lines.map((line, lineIndex) => <Fragment key={lineIndex}>{lineIndex > 0 && <br/>}<TutorInline text={line}/></Fragment>)}</p>;
  })}</div>;
}

export function FormulaBook({ saved, initialSubject = 'all', subjectSignal = 0, onBookmark, onRevised }) {
  const [subjectFilter, setSubjectFilter] = useState(initialSubject);
  const [topicFilter, setTopicFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [flashcard, setFlashcard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    setSubjectFilter(initialSubject || 'all');
    setTopicFilter('all');
    setFlashcard(0);
    setShowAnswer(false);
  }, [initialSubject, subjectSignal]);

  const availableTopics = useMemo(() => {
    const scope = subjectFilter === 'all' ? subjects : subjects.filter((item) => item.id === subjectFilter);
    return Array.from(new Set(scope.flatMap((item) => item.topics)));
  }, [subjectFilter]);

  const filtered = useMemo(() => formulaEntries.filter((item) =>
    (subjectFilter === 'all' || subjectFilter === item.subjectId)
    && (topicFilter === 'all' || topicFilter === item.topic)
    && `${item.subject} ${item.topic} ${item.label} ${item.expression} ${item.explanation}`.toLowerCase().includes(search.toLowerCase()),
  ), [subjectFilter, topicFilter, search]);

  useEffect(() => {
    setFlashcard(0);
    setShowAnswer(false);
  }, [subjectFilter, topicFilter, search]);

  const card = filtered.length ? filtered[flashcard % filtered.length] : null;
  const cardRevised = card ? (saved.revisedFormulas || []).includes(card.id) : false;
  return <>
    <PageHeading eyebrow="QUICK REFERENCE · FORMULAS" title="Formula book" copy="Search essential GATE 2027 ECE & General Aptitude formulas across all 10 subjects. Filter by topic, bookmark formulas, and test recall with flashcards." action={<span className="local-only-label">GATE 2027 · {formulaEntries.length} FORMULAS</span>} />
    <section className="content-card tool-controls">
      <label>Subject<select value={subjectFilter} onChange={(event) => { setSubjectFilter(event.target.value); setTopicFilter('all'); }}><option value="all">All subjects</option>{subjects.map((subject) => <option value={subject.id} key={subject.id}>{subject.name}</option>)}</select></label>
      <label>Topic<select value={topicFilter} onChange={(event) => setTopicFilter(event.target.value)}><option value="all">All topics</option>{availableTopics.map((topic) => <option value={topic} key={topic}>{topic}</option>)}</select></label>
      <label>Search formulas<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Formula, topic, or symbol…" /></label>
      <span>{filtered.length} formulas</span>
    </section>
    <section className="content-card formula-flashcard"><div><Eyebrow>QUICK REVISION · {card ? card.subject.toUpperCase() : 'NO MATCHES'}</Eyebrow><h2>{card ? card.label : 'Search to find a formula'}</h2></div>{card && <><div className={`flashcard-answer ${showAnswer?'revealed':''}`} aria-live="polite"><AnimatePresence mode="wait" initial={false}>{showAnswer?<motion.div key="revealed" initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:0.2,ease:EASE_OUT_EXPO}}><code>{card.expression}</code><p>{card.explanation}</p></motion.div>:<motion.span key="hidden" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.16}}>Recall the formula, assumptions, and units before revealing.</motion.span>}</AnimatePresence></div><div className="tool-actions"><motion.button whileTap={{scale:0.97}} transition={SPRING_SNAPPY} className="button button-outline" onClick={()=>setShowAnswer((value)=>!value)}>{showAnswer?'Hide answer':'Reveal answer'}</motion.button><motion.button whileTap={{scale:0.97}} transition={SPRING_SNAPPY} className="button button-outline" onClick={()=>{setShowAnswer(false);setFlashcard((value)=>value+1);}}>Next card</motion.button><motion.button whileTap={{scale:0.97}} transition={SPRING_SNAPPY} className="button button-primary" onClick={()=>onRevised(card)}>{cardRevised?'Revised today':'Mark revised'}</motion.button></div></>}</section>
    <div className="formula-grid">{filtered.map((item) => {
      const bookmarked = saved.bookmarks.includes(item.id);
      const revised = (saved.revisedFormulas || []).includes(item.id);
      return <article className="content-card formula-card" key={item.id}><div className="formula-card-heading"><Eyebrow>{item.subject.toUpperCase()} · {item.topic.toUpperCase()}</Eyebrow><button className={`bookmark-button ${bookmarked?'is-bookmarked':''}`} aria-label={bookmarked?'Remove formula bookmark':'Bookmark formula'} aria-pressed={bookmarked} onClick={()=>onBookmark(item)}><Icon name="bookmark" size={16} /></button></div><h2>{item.label}</h2><code>{item.expression}</code><p>{item.explanation}</p><small>{item.source}</small><div className="tool-actions"><button className="text-link" onClick={()=>onRevised(item)}>{revised?'Revised today':'Mark revised'}</button><span>Revision status is saved on this device.</span></div></article>;
    })}</div>
    {filtered.length===0&&<EmptyState title="No formulas found." copy="Try a different search, subject, or topic." />}
  </>;
}

function answerLabel(item, value) {
  if (value === null || value === undefined) return 'Not answered';
  if (item.type === 'NAT') return String(value);
  if (item.type === 'MSQ') return Array.isArray(value) ? value.map((choice) => `${String.fromCharCode(65 + choice)}. ${item.options?.[choice] || ''}`).join('; ') : 'Not answered';
  return item.options?.[value] ?? 'Not answered';
}

export function MistakeNotebook({ saved, onResolve, onNote, onReattempt, onSchedule }) {
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [showResolved, setShowResolved] = useState(false);
  const mistakes = (saved.mistakes || []).filter((item) =>
    (subjectFilter === 'all' || item.subjectId === subjectFilter)
    && (showResolved || !item.resolved),
  );
  return <>
    <PageHeading eyebrow="LEARN FROM EVERY ATTEMPT" title="Mistake notebook" copy="Incorrect answers from saved practice tests appear here, with your response, the correct answer, and a place for a personal note." action={<span className="local-only-label">{(saved.mistakes||[]).filter((item)=>!item.resolved).length} UNRESOLVED</span>} />
    <section className="content-card tool-controls"><label>Subject<select value={subjectFilter} onChange={(event)=>setSubjectFilter(event.target.value)}><option value="all">All subjects</option>{subjects.map((subject)=><option value={subject.id} key={subject.id}>{subject.name}</option>)}</select></label><label className="tool-checkbox"><input type="checkbox" checked={showResolved} onChange={(event)=>setShowResolved(event.target.checked)} /> Include resolved</label><span>{mistakes.length} mistakes</span></section>
    <div className="mistake-list">{mistakes.map((item)=> <article className={`content-card mistake-card ${item.resolved?'is-resolved':''}`} key={item.id}><div className="mistake-card-heading"><Eyebrow>{item.subject} · {item.topic} · {item.date}</Eyebrow><span className="mistake-frequency">Seen {item.frequency||1} time{item.frequency===1?'':'s'}</span></div><h2>{item.question}</h2><div className="answer-comparison"><p><span>Your answer</span><strong>{answerLabel(item,item.response)}</strong></p><p><span>Correct answer</span><strong>{answerLabel(item,item.answer)}</strong></p></div><MotionAccordion summary="Review explanation"><p>{item.solution}</p></MotionAccordion><label className="mistake-note-field">Personal note<textarea value={item.personalNote||''} onChange={(event)=>onNote(item.id,event.target.value)} placeholder="What will you remember next time?" rows="2" /></label><div className="tool-actions"><button className="button button-outline" onClick={()=>onReattempt(item)}>Reattempt</button><button className="text-link" onClick={()=>onSchedule(item)}>Schedule revision</button><button className="text-link" onClick={()=>onResolve(item.id)}>{item.resolved?'Reopen':'Mark resolved'}</button></div></article>)}</div>
    {mistakes.length===0&&<EmptyState title={showResolved?'No mistakes match this filter.':'No saved mistakes yet.'} copy="Incorrectly answered questions from practice tests will be added automatically. Unanswered questions are not treated as mistakes." />}
  </>;
}

export function RevisionPlanner({ saved, onReview, onAddTopic, onScheduleMistake }) {
  const today = new Date();
  today.setHours(0,0,0,0);
  const cards = saved.revisionCards || [];
  const due = cards.filter((card) => new Date(`${card.dueDate}T00:00:00`) <= today);
  const upcoming = cards.filter((card) => new Date(`${card.dueDate}T00:00:00`) > today).sort((a,b)=>a.dueDate.localeCompare(b.dueDate));
  return <>
    <PageHeading eyebrow="SPACED REPETITION" title="Revision schedule" copy="Review due topics and mistakes. Each successful review schedules the next pass after 3, 7, 14, then 30 days; a reset restarts at 1 day." action={<span className="local-only-label">{due.length} DUE</span>} />
    <section className="content-card revision-summary"><div><Eyebrow>DUE TODAY</Eyebrow><strong>{due.length}</strong></div><p>First review follows one day after an item is scheduled. Items move forward through the intervals only when you mark them reviewed.</p><div className="tool-actions"><button className="button button-outline" onClick={onAddTopic}>Schedule a completed topic</button><button className="button button-outline" onClick={onScheduleMistake}>Schedule an unresolved mistake</button></div></section>
    <div className="revision-columns"><section><div className="section-heading"><div><Eyebrow>READY TO REVISIT</Eyebrow><h2>Due now</h2></div></div>{due.map((card)=><article className="content-card revision-card" key={card.id}><Eyebrow>{card.subject} · {card.type}</Eyebrow><h3>{card.title}</h3><p>{card.topic}</p><div className="tool-actions"><button className="button button-outline" onClick={()=>onReview(card.id,'again')}>Need another day</button><button className="button button-primary" onClick={()=>onReview(card.id,'reviewed')}>Reviewed</button></div></article>)}{due.length===0&&<EmptyState title="Nothing due today." copy="Schedule a completed topic or an unresolved mistake to start spaced revision." />}</section><section><div className="section-heading"><div><Eyebrow>ON THE HORIZON</Eyebrow><h2>Upcoming</h2></div></div>{upcoming.map((card)=><article className="content-card revision-upcoming" key={card.id}><span>{card.subject} · {card.topic}</span><strong>{card.title}</strong><small>Due {card.dueDate} · Review {card.stage+1}</small></article>)}{upcoming.length===0&&<EmptyState title="No upcoming reviews." copy="Completed reviews will be scheduled automatically." />}</section></div>
  </>;
}

export function SettingsView({ saved, dark, accountEmail, cloudConfigured, onSave, onTheme }) {
  const [profile, setProfile] = useState({ studentName:'', preferredHours:saved.dailyGoal||4, priorities:[], reminders:false, ...(saved.profile||{}) });
  useEffect(() => {
    setProfile({ studentName:'', preferredHours:saved.dailyGoal||4, priorities:[], reminders:false, ...(saved.profile||{}) });
  }, [saved.profile, saved.dailyGoal]);
  const togglePriority=(id)=>setProfile((value)=>({...value,priorities:value.priorities.includes(id)?value.priorities.filter((item)=>item!==id):[...value.priorities,id]}));
  const submit=(event)=>{event.preventDefault();onSave({...profile,preferredHours:Number(profile.preferredHours)});};
  return <>
    <PageHeading eyebrow="YOUR STUDY PREFERENCES" title="Settings" copy={accountEmail ? 'Your study preferences sync with your account and are ready when you sign in on another device.' : cloudConfigured ? 'Personalize your study plan here. Sign in to sync these preferences across devices.' : 'Personalize your study plan. Your preferences are saved on this device until cloud sync is configured.'} />
    <form className="content-card settings-form" onSubmit={submit}><label>Student name<input value={profile.studentName} onChange={(event)=>setProfile((value)=>({...value,studentName:event.target.value}))} maxLength="60" placeholder="How should we address you?" /></label><label>Target exam<select value={profile.targetYear||'2027'} onChange={(event)=>setProfile((value)=>({...value,targetYear:event.target.value}))}><option value="2027">GATE 2027 · ECE</option></select></label><label>Preferred study hours per day<input type="number" min="1" max="12" value={profile.preferredHours} onChange={(event)=>setProfile((value)=>({...value,preferredHours:event.target.value}))} /></label><fieldset><legend>Subject priorities</legend><div className="priority-grid">{subjects.map((subject)=><label key={subject.id}><input type="checkbox" checked={profile.priorities.includes(subject.id)} onChange={()=>togglePriority(subject.id)} />{subject.name}</label>)}</div></fieldset><label className="tool-checkbox"><input type="checkbox" checked={profile.reminders} onChange={(event)=>setProfile((value)=>({...value,reminders:event.target.checked}))} /> Show a dashboard reminder when revisions are due</label><div className="settings-theme"><span><strong>Appearance</strong><small>{dark?'Dark theme':'Light theme'}</small></span><button className="button button-outline" type="button" onClick={onTheme}>Switch to {dark?'light':'dark'} mode</button></div><button className="button button-primary" type="submit">Save preferences</button></form>
  </>;
}

export function TutorView({ saved, onSaveMessages, accountEmail, cloudConfigured }) {
  const [messages,setMessages]=useState(saved.tutorMessages||[]);
  const [prompt,setPrompt]=useState('');
  const [image,setImage]=useState(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  useEffect(() => setMessages(saved.tutorMessages || []), [saved.tutorMessages]);
  const storeMessages=(next)=>{const bounded=next.slice(-100);setMessages(bounded);onSaveMessages(bounded);};
  const uploadImage=(event)=>{
    const file=event.target.files?.[0];
    if(!file)return;
    if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>2.2*1024*1024){setError('Choose a PNG, JPEG, or WebP image smaller than 2.2 MB.');event.target.value='';return;}
    const reader=new FileReader();
    reader.onload=()=>setImage({name:file.name,data:reader.result});
    reader.onerror=()=>setError('The selected image could not be read.');
    reader.readAsDataURL(file);
  };
  const ask=async(event,retryText=null)=>{
    event?.preventDefault();
    const text=(retryText??prompt).trim();
    if(!text&&!image){setError('Enter a question or attach an image.');return;}
    const userMessage={id:crypto.randomUUID(),role:'user',content:text||'Please solve the attached problem image.',createdAt:Date.now(),mode:'beginner',subject:'GATE ECE',topic:'General ECE'};
    const next=[...messages,userMessage];
    storeMessages(next);setPrompt('');setError('');setBusy(true);
    try {
      const response=await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'beginner',subject:'GATE ECE',topic:'General ECE',messages:next.slice(-12).map(({role,content})=>({role,content})),image:image?.data})});
      const payload=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(payload.error||`Tutor request failed (${response.status}).`);
      storeMessages([...next,{id:crypto.randomUUID(),role:'assistant',content:payload.answer,createdAt:Date.now(),mode:'beginner',subject:'GATE ECE',topic:'General ECE'}]);
      setImage(null);
    } catch (requestError) { setError(requestError.message||'Tutor service is unavailable.'); }
    finally { setBusy(false); }
  };
  return <>
    <PageHeading eyebrow="CONTEXT-AWARE STUDY HELP" title="AI study tutor" copy={`Ask for explanations, problem-solving, PYQ walkthroughs, quizzes, or revision notes. ${accountEmail ? 'Your conversation history syncs with this account.' : cloudConfigured ? 'Conversation history stays on this device until you sign in.' : 'Conversation history stays on this device until cloud sync is configured.'}`} action={<button className="text-link" onClick={()=>storeMessages([])}>Clear history</button>} />
    <div className="tutor-layout"><section className="content-card tutor-conversation"><div className="tutor-message-list">{messages.length===0&&!busy?<EmptyState title="Start with a topic or question." copy="Ask about any GATE ECE concept, numerical problem, or PYQ walkthrough." />:<>
      {messages.map((message)=><article className={`tutor-message ${message.role} tutor-message-enter`} key={message.id}><Eyebrow>{message.role==='assistant'?'AI TUTOR':'YOU'}</Eyebrow>{message.role==='assistant'?<TutorAnswer content={message.content}/>:<p className="tutor-message-copy">{message.content}</p>}{message.role==='assistant'&&<button className="text-link" onClick={()=>navigator.clipboard?.writeText(message.content).catch(()=>setError('Clipboard access is unavailable.'))}>Copy response</button>}</article>)}
      {busy&&<article className="tutor-message assistant tutor-skeleton-bubble" aria-live="polite" aria-label="AI tutor is writing a response"><Eyebrow>AI TUTOR</Eyebrow><div className="tutor-skeleton-lines"><span className="skeleton-line w-85" /><span className="skeleton-line w-90" /><span className="skeleton-line w-55" /></div></article>}
    </>}</div><form className="tutor-prompt" onSubmit={ask}><textarea value={prompt} onChange={(event)=>setPrompt(event.target.value)} rows="3" maxLength="4000" placeholder="Ask any GATE ECE question, numerical, or concept..." aria-label="Ask the AI tutor" /><div className="tutor-prompt-actions"><label className="button button-outline">Attach image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={uploadImage} /></label>{image&&<span>{image.name}<button type="button" className="text-link" onClick={()=>setImage(null)}>Remove</button></span>}<button className="button button-primary" disabled={busy}>{busy?'Thinking…':'Ask tutor'}</button></div>{error&&<p className="tutor-error" role="alert">{error}</p>}<small className="tutor-footnote">AI responses may be incorrect. Verify calculations and consult official GATE sources.</small></form></section></div>
  </>;
}
