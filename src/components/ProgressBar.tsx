import { motion } from 'framer-motion';

export function ProgressBar({
  current,
  total,
  questionLabel,
  ofLabel,
}: {
  current: number;
  total: number;
  questionLabel: string;
  ofLabel: string;
}) {
  const percent = Math.round((current / total) * 100);

  return (
    <div aria-label={`Progress ${percent}%`} className="w-full">
      <div className="mb-3 flex items-center justify-between text-sm font-semibold text-slate-600">
        <span>{questionLabel} {current} {ofLabel} {total}</span>
        <span>{percent}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500"
          initial={false}
          animate={{ width: `${percent}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        />
      </div>
    </div>
  );
}
