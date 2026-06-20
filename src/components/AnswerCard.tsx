import { motion } from 'framer-motion';
import type { KeyboardEvent } from 'react';

type AnswerCardProps = {
  id: string;
  name: string;
  text: string;
  selected: boolean;
  onSelect: () => void;
};

export function AnswerCard({ id, name, text, selected, onSelect }: AnswerCardProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <motion.div
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      whileHover={{ y: -3 }}
      animate={{ scale: selected ? 1.02 : 1 }}
      className={`cursor-pointer rounded-2xl border p-4 text-left shadow-sm transition ${
        selected
          ? 'border-violet-500 bg-violet-50 ring-4 ring-violet-100'
          : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-md'
      }`}
    >
      <input id={id} name={name} type="radio" checked={selected} onChange={onSelect} className="sr-only" />
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
        <span
          aria-hidden="true"
          className={`mt-1 grid size-5 shrink-0 place-items-center rounded-full border ${
            selected ? 'border-violet-600 bg-violet-600' : 'border-slate-300 bg-white'
          }`}
        >
          {selected && <span className="size-2 rounded-full bg-white" />}
        </span>
        <span className="text-sm font-medium leading-6 text-slate-700 sm:text-base">{text}</span>
      </label>
    </motion.div>
  );
}
