import React, { useState } from 'react';
import { WhatsAppIcon } from '../home/WhatsAppIcon';
import { whatsappLink } from '../home/theme';

export type Field = {
  name: string;
  label: string;
  type?: 'text' | 'tel' | 'date' | 'number' | 'select' | 'textarea';
  options?: string[];
  required?: boolean;
  placeholder?: string;
  min?: number;
  wide?: boolean;
};

type Props = { title: string; subject: string; fields: Field[] };

const today = () => new Date().toISOString().slice(0, 10);
const inputCls =
  'w-full rounded-xl border border-[#AEB5B0] bg-white px-4 py-3 text-[15px] outline-none focus:border-[#485342] focus:ring-2 focus:ring-[#485342]/20';

// There is no backend: submitting opens WhatsApp with the answers filled in,
// and the guest presses send.
export const EnquiryForm: React.FC<Props> = ({ title, subject, fields }) => {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = fields
      .map((f) => [f.label, String(data.get(f.name) ?? '').trim()] as const)
      .filter(([, v]) => v)
      .map(([l, v]) => `${l}: ${v}`);
    window.open(whatsappLink(`${subject}\n\n${lines.join('\n')}`), '_blank', 'noopener');
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="rounded-[28px] bg-white p-6 md:p-10 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]">
      <h3 className="font-display text-[28px] md:text-[36px] leading-tight">{title}</h3>
      <p className="text-sm text-[#6B7665] mt-2">
        We reply on WhatsApp. Submitting opens WhatsApp with your details filled in; just press send.
      </p>
      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        {fields.map((f) => {
          const id = `f-${f.name}`;
          const common = { id, name: f.name, required: f.required, placeholder: f.placeholder };
          return (
            <label key={f.name} htmlFor={id} className={`block ${f.wide || f.type === 'textarea' ? 'sm:col-span-2' : ''}`}>
              <span className="block text-sm font-medium mb-1.5">
                {f.label}
                {f.required && <span className="text-[#C2571A]"> *</span>}
              </span>
              {f.type === 'select' ? (
                <select {...common} className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Select…
                  </option>
                  {f.options?.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : f.type === 'textarea' ? (
                <textarea {...common} rows={3} className={inputCls} />
              ) : (
                <input
                  {...common}
                  type={f.type ?? 'text'}
                  min={f.type === 'date' ? today() : f.min}
                  inputMode={f.type === 'tel' ? 'tel' : undefined}
                  pattern={f.type === 'tel' ? '[0-9+ ]{10,15}' : undefined}
                  className={inputCls}
                />
              )}
            </label>
          );
        })}
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-8 py-3.5 font-medium uppercase tracking-[0.15em] text-sm hover:bg-[#1ebe5a]"
      >
        <WhatsAppIcon /> Send on WhatsApp
      </button>
      {sent && (
        <p className="mt-3 text-sm text-[#485342]" role="status">
          WhatsApp opened in a new tab. If it didn't, message us on 96262 68231.
        </p>
      )}
    </form>
  );
};
