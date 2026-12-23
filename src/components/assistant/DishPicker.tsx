import React, { useMemo, useState } from 'react';
import { Minus, Plus, Search } from 'lucide-react';
import { BREAKFAST, DINNER, dietOf, type Diet, type MenuCategory } from '../menu/menuData';

const DOT: Record<Exclude<Diet, 'mixed'>, string> = {
  veg: 'border-green-700 after:bg-green-700',
  egg: 'border-amber-500 after:bg-amber-500',
  nonveg: 'border-red-700 after:bg-red-700',
};

const MENUS: { id: 'breakfast' | 'dinner'; label: string; cats: MenuCategory[] }[] = [
  { id: 'breakfast', label: '🌅 Breakfast', cats: BREAKFAST },
  { id: 'dinner', label: '🌙 Lunch & Dinner', cats: DINNER },
];

type Props = { onDone: (display: string) => void };

// The food menu inside the chat: browse with photos, tap + to add dishes.
export const DishPicker: React.FC<Props> = ({ onDone }) => {
  const [menu, setMenu] = useState<'breakfast' | 'dinner'>('breakfast');
  const [cat, setCat] = useState<string>('all');
  const [q, setQ] = useState('');
  const [qty, setQty] = useState<Record<string, number>>({});

  const cats = MENUS.find((m) => m.id === menu)!.cats;
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    // A search looks through both menus; otherwise show the chosen menu/category.
    const source = needle ? [...BREAKFAST, ...DINNER] : cats.filter((c) => cat === 'all' || c.id === cat);
    return source.flatMap((c) =>
      c.items
        .filter((i) => !needle || i.name.toLowerCase().includes(needle))
        .map((i) => ({ name: i.name, image: i.image ?? c.image, diet: dietOf(i.name, c.diet), cat: c.title })),
    );
  }, [cats, cat, q]);

  const change = (name: string, d: number) =>
    setQty((s) => {
      const n = Math.max(0, Math.min(50, (s[name] ?? 0) + d));
      const next = { ...s };
      if (n) next[name] = n;
      else delete next[name];
      return next;
    });

  const picked: [string, number][] = Object.entries(qty);
  const count = picked.reduce((n, [, v]) => n + v, 0);

  return (
    <div className="flex max-h-[52svh] flex-col gap-2 sm:max-h-[400px]">
      <div className="flex gap-1.5">
        {MENUS.map((m) => (
          <button
            key={m.id}
            onClick={() => (setMenu(m.id), setCat('all'), setQ(''))}
            className={`flex-1 rounded-full px-3 py-1.5 text-sm ${menu === m.id && !q ? 'bg-[#075E54] text-white' : 'bg-white'}`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <label className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5">
        <Search className="h-4 w-4 text-black/40" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dishes, e.g. biriyani" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
      </label>
      {!q && (
        <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
          {[{ id: 'all', title: 'All' }, ...cats].map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs ${cat === c.id ? 'border-[#128C7E] bg-[#128C7E] text-white' : 'border-black/10 bg-white'}`}
            >
              {c.title}
            </button>
          ))}
        </div>
      )}

      <ul className="min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-1">
        {rows.map((r) => {
          const n = qty[r.name] ?? 0;
          return (
            <li key={`${r.cat}-${r.name}`} className={`flex items-center gap-2.5 rounded-xl bg-white p-1.5 ${n ? 'ring-2 ring-[#25D366]' : ''}`}>
              <img src={r.image} alt={r.name} loading="lazy" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[13.5px] leading-tight">
                  {r.diet !== 'mixed' && (
                    <span
                      title={r.diet}
                      className={`relative inline-block h-3 w-3 shrink-0 border after:absolute after:inset-[2px] after:rounded-full ${DOT[r.diet]}`}
                    />
                  )}
                  <span className="truncate">{r.name}</span>
                </p>
                {q && <p className="truncate text-[11px] text-black/45">{r.cat}</p>}
              </div>
              {n ? (
                <div className="flex shrink-0 items-center gap-1.5">
                  <button onClick={() => change(r.name, -1)} className="flex h-7 w-7 items-center justify-center rounded-full bg-black/5" aria-label={`Less ${r.name}`}>
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-medium">{n}</span>
                  <button onClick={() => change(r.name, 1)} className="flex h-7 w-7 items-center justify-center rounded-full bg-[#128C7E] text-white" aria-label={`More ${r.name}`}>
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button onClick={() => change(r.name, 1)} className="shrink-0 rounded-full border border-[#128C7E] px-3 py-1 text-xs font-medium text-[#128C7E]">
                  ADD
                </button>
              )}
            </li>
          );
        })}
        {!rows.length && <li className="py-6 text-center text-sm text-black/50">No dish found</li>}
      </ul>

      <button
        onClick={() => onDone(picked.length ? picked.map(([k, v]) => `${k} ×${v}`).join(', ') : 'Will choose later')}
        className="w-full shrink-0 rounded-full bg-[#128C7E] py-2.5 text-sm font-medium text-white"
      >
        {count ? `Continue with ${count} item${count > 1 ? 's' : ''}` : 'Skip, choose dishes later'}
      </button>
    </div>
  );
};
