import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import { t } from '../data/i18n';
import type { Language, Scores } from '../types/leadership';

export function RadarScoreChart({ scores, language }: { scores: Scores; language: Language }) {
  const data = [
    { style: language === 'en' ? 'Directing' : 'Dirigir', score: scores.S1 },
    { style: language === 'en' ? 'Coaching' : 'Entrenar', score: scores.S2 },
    { style: language === 'en' ? 'Supporting' : 'Apoyar', score: scores.S3 },
    { style: language === 'en' ? 'Delegating' : 'Delegar', score: scores.S4 },
  ];

  return (
    <div className="h-72 w-full" aria-label={t(language, 'leadershipDimensions')}>
      <ResponsiveContainer>
        <RadarChart data={data}>
          <PolarGrid stroke="#d7ddec" />
          <PolarAngleAxis dataKey="style" tick={{ fill: '#475569', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 20]} tick={false} axisLine={false} />
          <Radar
            dataKey="score"
            stroke="#6757ff"
            fill="#6757ff"
            fillOpacity={0.35}
            strokeWidth={3}
            isAnimationActive
            animationDuration={1200}
            animationEasing="ease-out"
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
