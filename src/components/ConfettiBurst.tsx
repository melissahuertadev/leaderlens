import { motion } from 'framer-motion';

const pieces = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  x: ((index % 9) - 4) * 34,
  y: -80 - (index % 5) * 22,
  rotate: (index * 47) % 260,
  color: ['#7c3aed', '#2563eb', '#06b6d4', '#a855f7', '#38bdf8'][index % 5],
  delay: (index % 7) * 0.025,
}));

export function ConfettiBurst({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center overflow-hidden" aria-hidden="true">
      <div className="relative size-20">
        {pieces.map((piece) => (
          <motion.span
            key={piece.id}
            initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 1, 0], x: piece.x, y: piece.y, rotate: piece.rotate, scale: [0.6, 1, 1] }}
            transition={{ duration: 1.45, delay: piece.delay, ease: 'easeOut' }}
            className="absolute left-1/2 top-1/2 h-3 w-1.5 rounded-full"
            style={{ backgroundColor: piece.color }}
          />
        ))}
      </div>
    </div>
  );
}
