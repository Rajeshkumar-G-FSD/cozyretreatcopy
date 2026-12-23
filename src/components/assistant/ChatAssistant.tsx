import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, RotateCcw, Send, X } from 'lucide-react';
import { WhatsAppIcon } from '../home/WhatsAppIcon';
import { whatsappLink } from '../home/theme';
import { DishPicker } from './DishPicker';
import { COUNTRIES, stepsFor, TOPICS, type Step, type TopicId } from './flows';

export const OPEN_ASSISTANT = 'open-assistant';
/** Open the assistant from anywhere, optionally straight into a topic. */
export const openAssistant = (topic?: TopicId) =>
  window.dispatchEvent(new CustomEvent(OPEN_ASSISTANT, { detail: { topic } }));

type Msg = { from: 'bot' | 'user'; text: string };
type Answers = Record<string, string>;

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + n);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const nice = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const nightsBetween = (a: string, b: string) =>
  Math.round((new Date(`${b}T00:00:00`).getTime() - new Date(`${a}T00:00:00`).getTime()) / 86400000);

const openPicker = (el: HTMLInputElement | null) => {
  if (!el) return;
  el.focus();
  try {
    el.showPicker?.();
  } catch {
    /* some browsers only open pickers on a direct click */
  }
};

const topicFromHash = (): TopicId | undefined => {
  const h = window.location.hash.slice(1);
  if (h === 'menu') return 'food';
  return TOPICS.some((t) => t.id === h) ? (h as TopicId) : undefined;
};

const inputCls =
  'min-w-0 flex-1 rounded-full border border-black/10 bg-white px-4 py-2.5 text-[15px] outline-none focus:border-[#128C7E]';
const sendCls =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#128C7E] text-white disabled:opacity-40';

/* ------------------------------ answer inputs ------------------------------ */

type InputProps = { step: Step; onAnswer: (display: string, values: Answers) => void };

const NameInput: React.FC<InputProps> = ({ step, onAnswer }) => {
  const [v, setV] = useState('');
  const ok = v.trim().replace(/\s/g, '').length >= 2;
  return (
    <form className="flex gap-2" onSubmit={(e) => (e.preventDefault(), ok && onAnswer(v.trim(), { [step.id]: v.trim() }))}>
      <input
        autoFocus
        className={inputCls}
        value={v}
        placeholder={step.placeholder}
        // letters and single spaces only
        onChange={(e) => setV(e.target.value.replace(/[^A-Za-z\s]/g, '').replace(/\s{2,}/g, ' ').slice(0, 40))}
        aria-label="Your name"
      />
      <button className={sendCls} disabled={!ok} aria-label="Send">
        <Send className="w-5 h-5" />
      </button>
    </form>
  );
};

const TextInput: React.FC<InputProps> = ({ step, onAnswer }) => {
  const [v, setV] = useState('');
  const ok = v.trim().length >= 2;
  return (
    <form className="flex gap-2" onSubmit={(e) => (e.preventDefault(), ok && onAnswer(v.trim(), { [step.id]: v.trim() }))}>
      <input autoFocus className={inputCls} value={v} placeholder={step.placeholder} onChange={(e) => setV(e.target.value.slice(0, 80))} />
      <button className={sendCls} disabled={!ok} aria-label="Send">
        <Send className="w-5 h-5" />
      </button>
    </form>
  );
};

const PhoneInput: React.FC<InputProps> = ({ step, onAnswer }) => {
  const [iso, setIso] = useState('IN');
  const [num, setNum] = useState('');
  const c = COUNTRIES.find((x) => x.iso === iso)!;
  const ok = num.length >= c.min && num.length <= c.max && (c.iso !== 'IN' || /^[6-9]/.test(num));
  const full = `${c.dial} ${num}`;
  return (
    <form className="space-y-1.5" onSubmit={(e) => (e.preventDefault(), ok && onAnswer(`${c.flag} ${full}`, { [step.id]: full }))}>
      <div className="flex gap-2">
        <select
          value={iso}
          onChange={(e) => setIso(e.target.value)}
          className="w-[104px] shrink-0 rounded-full border border-black/10 bg-white px-3 py-2.5 text-[15px] outline-none"
          aria-label="Country code"
        >
          {COUNTRIES.map((x) => (
            <option key={x.iso} value={x.iso}>
              {x.flag} {x.dial} {x.iso}
            </option>
          ))}
        </select>
        <input
          autoFocus
          type="tel"
          inputMode="numeric"
          className={inputCls}
          value={num}
          placeholder={c.min === c.max ? `${c.min}-digit number` : `${c.min}–${c.max} digits`}
          onChange={(e) => setNum(e.target.value.replace(/\D/g, '').slice(0, c.max))}
          aria-label="Phone number"
        />
        <button className={sendCls} disabled={!ok} aria-label="Send">
          <Send className="w-5 h-5" />
        </button>
      </div>
      {num.length > 0 && !ok && (
        <p className="px-2 text-xs text-[#B3261E]">
          {c.iso === 'IN' && !/^[6-9]/.test(num) ? 'Indian mobile numbers start with 6, 7, 8 or 9.' : `Enter ${c.min === c.max ? c.min : `${c.min}–${c.max}`} digits for ${c.name}.`}
        </p>
      )}
    </form>
  );
};

const NumberInput: React.FC<InputProps> = ({ step, onAnswer }) => {
  const [v, setV] = useState('');
  const n = Number(v);
  const ok = n >= 1 && n <= 999;
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {['1', '2', '4', '6', '10', '20'].map((q) => (
          <button key={q} onClick={() => onAnswer(q, { [step.id]: q })} className="rounded-full border border-[#128C7E] px-4 py-1.5 text-sm text-[#128C7E] hover:bg-[#128C7E] hover:text-white">
            {q}
          </button>
        ))}
      </div>
      <form className="flex gap-2" onSubmit={(e) => (e.preventDefault(), ok && onAnswer(String(n), { [step.id]: String(n) }))}>
        <input className={inputCls} inputMode="numeric" value={v} placeholder="Or type a number" onChange={(e) => setV(e.target.value.replace(/\D/g, '').slice(0, 3))} />
        <button className={sendCls} disabled={!ok} aria-label="Send">
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};

const OTHER_HINT: Record<string, string> = {
  pickup: 'Type your pickup city / place',
  purpose: 'Type the work needed',
};

const ChoiceInput: React.FC<InputProps> = ({ step, onAnswer }) => {
  // Picking "Other" swaps the buttons for a text field so the guest can say what they need.
  const [other, setOther] = useState(false);
  const [v, setV] = useState('');
  const ok = v.trim().length >= 2;

  if (other) {
    return (
      <div className="space-y-2">
        <form className="flex gap-2" onSubmit={(e) => (e.preventDefault(), ok && onAnswer(v.trim(), { [step.id]: `Other: ${v.trim()}` }))}>
          <input
            autoFocus
            className={inputCls}
            value={v}
            placeholder={OTHER_HINT[step.id] ?? 'Please type here'}
            onChange={(e) => setV(e.target.value.slice(0, 80))}
            aria-label={`${step.label}: other`}
          />
          <button className={sendCls} disabled={!ok} aria-label="Send">
            <Send className="w-5 h-5" />
          </button>
        </form>
        <button onClick={() => (setOther(false), setV(''))} className="px-2 text-xs text-[#128C7E] underline">
          ← Back to options
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {step.options!.map((o) => (
        <button
          key={o}
          onClick={() => (/^other\b/i.test(o) ? setOther(true) : onAnswer(o, { [step.id]: o }))}
          className="rounded-full border border-[#128C7E] bg-white px-4 py-2 text-left text-sm text-[#128C7E] hover:bg-[#128C7E] hover:text-white"
        >
          {o}
        </button>
      ))}
    </div>
  );
};

const MultiInput: React.FC<InputProps> = ({ step, onAnswer }) => {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (o: string) => setPicked((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]));
  const ordered = step.options!.filter((o) => picked.includes(o));
  const text = ordered.length ? ordered.join(', ') : 'No food needed';
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        {step.options!.map((o) => {
          const on = picked.includes(o);
          return (
            <button
              key={o}
              type="button"
              role="checkbox"
              aria-checked={on}
              onClick={() => toggle(o)}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors ${
                on ? 'border-[#128C7E] bg-[#128C7E]/10 text-[#075E54]' : 'border-black/10 bg-white'
              }`}
            >
              <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${on ? 'border-[#128C7E] bg-[#128C7E] text-white' : 'border-black/30'}`}>
                {on && <Check className="h-3.5 w-3.5" />}
              </span>
              {o}
            </button>
          );
        })}
      </div>
      <button onClick={() => onAnswer(text, { [step.id]: text })} className="w-full rounded-full bg-[#128C7E] py-2.5 text-sm font-medium text-white">
        {ordered.length ? `Continue with ${ordered.length} selected` : 'Skip, no food needed'}
      </button>
    </div>
  );
};

const DateInput: React.FC<InputProps> = ({ step, onAnswer }) => {
  const ref = useRef<HTMLInputElement>(null);
  const [v, setV] = useState('');
  useEffect(() => openPicker(ref.current), []);
  return (
    <form className="flex gap-2" onSubmit={(e) => (e.preventDefault(), v && onAnswer(nice(v), { [step.id]: nice(v) }))}>
      <input ref={ref} type="date" min={todayISO()} value={v} onChange={(e) => setV(e.target.value)} onClick={() => openPicker(ref.current)} className={inputCls} aria-label={step.label} />
      <button className={sendCls} disabled={!v} aria-label="Send">
        <Send className="w-5 h-5" />
      </button>
    </form>
  );
};

const DateRangeInput: React.FC<InputProps> = ({ onAnswer }) => {
  const inRef = useRef<HTMLInputElement>(null);
  const outRef = useRef<HTMLInputElement>(null);
  const [checkIn, setIn] = useState('');
  const [checkOut, setOut] = useState('');
  useEffect(() => openPicker(inRef.current), []);
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;

  const onIn = (v: string) => {
    setIn(v);
    if (!v) return;
    if (!checkOut || checkOut <= v) setOut('');
    // As soon as check-in is chosen, open the check-out calendar.
    setTimeout(() => openPicker(outRef.current), 150);
  };

  const done = () =>
    onAnswer(`${nice(checkIn)} → ${nice(checkOut)} (${nights} night${nights > 1 ? 's' : ''})`, {
      checkin: nice(checkIn),
      checkout: nice(checkOut),
      nights: String(nights),
    });

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-black/60">
          Check-in
          <input ref={inRef} type="date" min={todayISO()} value={checkIn} onChange={(e) => onIn(e.target.value)} onClick={() => openPicker(inRef.current)} className={`${inputCls} mt-1 w-full`} />
        </label>
        <label className="text-xs text-black/60">
          Check-out
          <input
            ref={outRef}
            type="date"
            disabled={!checkIn}
            min={checkIn ? addDays(checkIn, 1) : todayISO()}
            value={checkOut}
            onChange={(e) => setOut(e.target.value)}
            onClick={() => openPicker(outRef.current)}
            className={`${inputCls} mt-1 w-full disabled:bg-black/5`}
          />
        </label>
      </div>
      <button disabled={nights < 1} onClick={done} className="w-full rounded-full bg-[#128C7E] py-2.5 text-sm font-medium text-white disabled:opacity-40">
        {nights >= 1 ? `Confirm ${nights} night${nights > 1 ? 's' : ''}` : checkIn ? 'Now pick check-out' : 'Pick check-in first'}
      </button>
    </div>
  );
};

const DishesInput: React.FC<InputProps> = ({ step, onAnswer }) => (
  <DishPicker onDone={(text) => onAnswer(text, { [step.id]: text })} />
);

const INPUTS: Record<Step['kind'], React.FC<InputProps>> = {
  dishes: DishesInput,
  name: NameInput,
  text: TextInput,
  phone: PhoneInput,
  number: NumberInput,
  choice: ChoiceInput,
  multi: MultiInput,
  date: DateInput,
  daterange: DateRangeInput,
};

/* ------------------------------- assistant ------------------------------- */

export const ChatAssistant: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<TopicId | null>(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [log, setLog] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(0);

  const steps = useMemo(() => (topic ? stepsFor(topic) : []), [topic]);
  const step: Step | undefined = steps[idx];
  const finished = !!topic && idx >= steps.length;
  const topicInfo = TOPICS.find((t) => t.id === topic);

  const fill = (q: string, a: Answers) => q.replace('{name}', a.name?.split(' ')[0] ?? '');

  const botSay = (text: string, delay = 550) => {
    setTyping(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setLog((l) => [...l, { from: 'bot', text }]);
    }, delay);
  };

  const start = (t?: TopicId) => {
    setAnswers({});
    setIdx(0);
    if (t) {
      setTopic(t);
      const info = TOPICS.find((x) => x.id === t)!;
      setLog([{ from: 'bot', text: `Hi! 👋 I'm the Cozy Retreat assistant. Let's get your ${info.title.toLowerCase()} ready for WhatsApp.` }]);
      botSay(stepsFor(t)[0].question);
    } else {
      setTopic(null);
      setLog([]);
      botSay("Hi! 👋 I'm the Cozy Retreat assistant. What can I help you with today?", 300);
    }
  };

  const pickTopic = (t: TopicId) => {
    const info = TOPICS.find((x) => x.id === t)!;
    setLog((l) => [...l, { from: 'user', text: info.label }]);
    setTopic(t);
    setIdx(0);
    botSay(stepsFor(t)[0].question);
  };

  const answer = (display: string, values: Answers) => {
    const next = { ...answers, ...values };
    setAnswers(next);
    setLog((l) => [...l, { from: 'user', text: display }]);
    const n = idx + 1;
    setIdx(n);
    if (n < steps.length) botSay(fill(steps[n].question, next));
    else botSay('All set! Here is your summary. Tap “Send to WhatsApp” and press send in WhatsApp. ✅');
  };

  // Open from the floating button or from any page's "Book" buttons.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const t = (e as CustomEvent<{ topic?: TopicId }>).detail?.topic;
      setOpen(true);
      if (t && t !== topic) start(t);
      else if (!log.length) start(topicFromHash());
    };
    window.addEventListener(OPEN_ASSISTANT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT, onOpen);
  });

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [log, typing, idx]);

  const summary: [string, string][] = useMemo(() => {
    if (!topic) return [];
    const rows: [string, string][] = [];
    for (const s of steps) {
      if (s.kind === 'daterange') {
        if (answers.checkin) {
          rows.push(['Check-in', answers.checkin], ['Check-out', answers.checkout], ['Nights', answers.nights]);
        }
      } else if (answers[s.id]) rows.push([s.label, answers[s.id]]);
    }
    return rows;
  }, [answers, steps, topic]);

  const message = topicInfo
    ? [`*${topicInfo.title}* (via website assistant)`, '', ...summary.map(([k, v]) => `*${k}:* ${v}`)].join('\n')
    : '';

  const toggle = () => {
    if (open) return setOpen(false);
    setOpen(true);
    if (!log.length) start(topicFromHash());
  };

  const Input = step && !typing ? INPUTS[step.kind] : null;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Cozy Retreat WhatsApp assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed z-[60] inset-x-2 bottom-24 sm:inset-x-auto sm:right-5 sm:w-[390px] h-[min(640px,calc(100svh-120px))] flex flex-col overflow-hidden rounded-3xl bg-[#ECE5DD] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] origin-bottom-right"
          >
            <header className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
              <img src="/images/cozy_retreat_logo.png" alt="" className="h-10 w-10 rounded-full bg-white object-cover" />
              <div className="min-w-0 flex-1">
                <p className="font-medium leading-tight">Cozy Retreat Assistant</p>
                <p className="text-xs text-white/75">{typing ? 'typing…' : 'Replies on WhatsApp · 96262 68231'}</p>
              </div>
              <button onClick={() => start()} className="rounded-full p-2 hover:bg-white/10" aria-label="Start over" title="Start over">
                <RotateCcw className="h-5 w-5" />
              </button>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-white/10" aria-label="Close assistant">
                <X className="h-5 w-5" />
              </button>
            </header>

            <div ref={bodyRef} className="flex-1 space-y-2 overflow-y-auto px-3 py-4" aria-live="polite">
              {log.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-[14.5px] leading-snug shadow-sm ${
                    m.from === 'bot' ? 'bg-white rounded-tl-sm' : 'ml-auto bg-[#DCF8C6] rounded-tr-sm'
                  }`}
                >
                  {m.text}
                </motion.div>
              ))}
              {typing && (
                <div className="flex w-16 gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="h-2 w-2 rounded-full bg-black/40"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              )}

              {finished && !typing && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="font-medium">{topicInfo?.title}</p>
                  <dl className="mt-2 space-y-1 text-sm">
                    {summary.map(([k, v]) => (
                      <div key={k} className="flex gap-2">
                        <dt className="w-24 shrink-0 text-black/55">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              )}
            </div>

            <footer className="border-t border-black/5 bg-[#F0F0F0] p-3">
              {!topic && !typing && (
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => pickTopic(t.id)}
                      className="rounded-full border border-[#128C7E] bg-white px-3.5 py-2 text-sm text-[#128C7E] hover:bg-[#128C7E] hover:text-white"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              )}
              {Input && step && <Input key={`${topic}-${idx}`} step={step} onAnswer={answer} />}
              {finished && !typing && (
                <div className="flex gap-2">
                  <button onClick={() => start(topic!)} className="rounded-full border border-black/15 bg-white px-4 py-2.5 text-sm">
                    Edit
                  </button>
                  <a
                    href={whatsappLink(message)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 text-sm font-medium text-white hover:bg-[#1ebe5a]"
                  >
                    <WhatsAppIcon /> Send to WhatsApp
                  </a>
                </div>
              )}
            </footer>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        onClick={toggle}
        aria-label={open ? 'Close assistant' : 'Chat with Cozy Retreat on WhatsApp'}
        className="group fixed bottom-5 right-5 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        {!open && <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />}
        {open ? <X className="relative h-7 w-7" /> : <WhatsAppIcon className="relative h-8 w-8" />}
        {!open && (
          <span className="pointer-events-none absolute right-[76px] hidden whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-[#075E54] shadow-md sm:block">
            Book or ask us 💬
          </span>
        )}
      </button>
    </>
  );
};
