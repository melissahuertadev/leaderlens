import { profiles } from '../data/profiles';
import { questions } from '../data/questions';
import type { Language, LeadershipStyle, Scores, StyleInterpretation } from '../types/leadership';

const styles: LeadershipStyle[] = ['S1', 'S2', 'S3', 'S4'];

const interpretationCopy = {
  en: {
    low: 'Low preference. You rarely choose this style, so it may be a stretch mode or one you use only under pressure.',
    moderate: 'Moderate preference. You can access this style, but it is not your default leadership response.',
    high: 'High preference. This style is a reliable part of your leadership toolkit and appears often in your decisions.',
    veryHigh: 'Very high preference. This style strongly shapes your leadership identity and may become overused if the situation calls for another response.',
  },
  es: {
    low: 'Preferencia baja. Rara vez eliges este estilo, por lo que puede ser un modo de esfuerzo o uno que usas solo bajo presión.',
    moderate: 'Preferencia moderada. Puedes acceder a este estilo, pero no es tu respuesta de liderazgo por defecto.',
    high: 'Preferencia alta. Este estilo es una parte confiable de tu repertorio y aparece con frecuencia en tus decisiones.',
    veryHigh: 'Preferencia muy alta. Este estilo moldea fuertemente tu identidad de liderazgo y puede sobreutilizarse si la situación pide otra respuesta.',
  },
};

const rangeLabels = {
  en: {
    low: 'Low',
    moderate: 'Moderate',
    high: 'High',
    veryHigh: 'Very high',
  },
  es: {
    low: 'Bajo',
    moderate: 'Moderado',
    high: 'Alto',
    veryHigh: 'Muy alto',
  },
};

export function calculateScores(answers: Record<number, LeadershipStyle>): Scores {
  const base = styles.reduce((acc, style) => ({ ...acc, [style]: 0 }), {} as Scores);

  return Object.values(answers).reduce((scores, answer) => {
    scores[answer] += 1;
    return scores;
  }, base);
}

export function getRankedStyles(scores: Scores): LeadershipStyle[] {
  return [...styles].sort((a, b) => scores[b] - scores[a]);
}

export function getTopStyle(scores: Scores): LeadershipStyle {
  return getRankedStyles(scores)[0];
}

export function getSecondaryStyle(scores: Scores): LeadershipStyle {
  return getRankedStyles(scores)[1];
}

export function getAdaptability(scores: Scores): number {
  const answered = Object.values(scores).reduce((sum, score) => sum + score, 0);
  if (!answered) return 0;

  const usedStyles = Object.values(scores).filter(Boolean).length;
  const ranked = getRankedStyles(scores);
  const top = scores[ranked[0]];
  const second = scores[ranked[1]];
  const styleCoverage = usedStyles / styles.length;
  const secondaryStrength = second / Math.max(top, 1);
  const dominancePenalty = top / answered;

  return Math.round((styleCoverage * 0.42 + secondaryStrength * 0.38 + (1 - dominancePenalty) * 0.2) * 100);
}

export function getInterpretationRange(percent: number, language: Language) {
  if (percent < 20) return { label: rangeLabels[language].low, summary: interpretationCopy[language].low };
  if (percent < 35) return { label: rangeLabels[language].moderate, summary: interpretationCopy[language].moderate };
  if (percent < 50) return { label: rangeLabels[language].high, summary: interpretationCopy[language].high };
  return { label: rangeLabels[language].veryHigh, summary: interpretationCopy[language].veryHigh };
}

export function getStyleInterpretations(scores: Scores, language: Language): StyleInterpretation[] {
  const total = questions.length;
  return styles.map((style) => {
    const percent = Math.round((scores[style] / total) * 100);
    const range = getInterpretationRange(percent, language);
    return {
      style,
      score: scores[style],
      percent,
      range: range.label,
      summary: range.summary,
    };
  });
}

export function getPairingRecommendations(dominant: LeadershipStyle, secondary: LeadershipStyle, language: Language): string[] {
  const pair = `${dominant}-${secondary}`;
  const copy: Record<Language, Record<string, string[]>> = {
    en: {
      'S1-S2': ['Use your structure to create safety, then quickly add explanation and coaching so people do not become dependent on instructions.', 'Watch for moments when the team has learned enough to move from close direction into shared problem solving.'],
      'S1-S3': ['Pair clear expectations with more listening. Your secondary support style can soften directive moments and increase commitment.', 'Before increasing control, ask whether the issue is truly skill, motivation, or unclear priorities.'],
      'S1-S4': ['You may move sharply from control to autonomy. Make the handoff explicit with outcomes, boundaries, and review points.', 'Use S2 or S3 as a bridge when people are capable but not yet ready for full delegation.'],
      'S2-S1': ['Your coaching is strongest when paired with crisp expectations. Keep feedback specific and avoid turning every issue into a long discussion.', 'Use directiveness for new or risky work, then reduce it as competence grows.'],
      'S2-S3': ['This is a strong development blend: explain the work, then invite ownership. Keep checking whether people need instruction or confidence.', 'Be careful not to over-support when a clear decision would help the team more.'],
      'S2-S4': ['You can develop people toward autonomy. Make the transition visible by naming what you will stop approving and what they now own.', 'Avoid staying in coaching mode after the person is ready to lead independently.'],
      'S3-S1': ['Your supportive instinct is strengthened by your ability to add clarity when confidence alone is not enough.', 'Use direct guidance when standards are unclear, then return ownership once the path is stable.'],
      'S3-S2': ['You are well positioned for teams that need both commitment and learning. Balance encouragement with practical coaching.', 'When discussions loop, add decision criteria and next steps.'],
      'S3-S4': ['Your support can become a launchpad for delegation. Clarify which decisions the team now owns and stay available without hovering.', 'Use brief review points to prevent drift while preserving autonomy.'],
      'S4-S1': ['You value autonomy but can become directive when outcomes drift. Make expectations explicit before stepping back.', 'Do not wait too long to add coaching if capability or commitment is uneven.'],
      'S4-S2': ['You delegate well and can coach when growth is needed. Use your secondary coaching style to prepare people before a full handoff.', 'Name the learning milestones that signal readiness for more autonomy.'],
      'S4-S3': ['You create trust and autonomy. Keep a supportive connection so delegation does not feel like distance.', 'Ask periodic reflection questions to surface commitment or alignment issues early.'],
    },
    es: {
      'S1-S2': ['Usa tu estructura para crear seguridad y luego agrega explicación y coaching para que las personas no dependan de instrucciones.', 'Observa cuándo el equipo ya aprendió lo suficiente para pasar de dirección cercana a resolución compartida.'],
      'S1-S3': ['Combina expectativas claras con más escucha. Tu estilo secundario de apoyo puede suavizar momentos directivos y aumentar compromiso.', 'Antes de aumentar control, pregunta si el problema es habilidad, motivación o prioridades poco claras.'],
      'S1-S4': ['Puedes pasar bruscamente de control a autonomía. Haz explícito el traspaso con resultados, límites y puntos de revisión.', 'Usa S2 o S3 como puente cuando las personas son capaces pero aún no están listas para delegación total.'],
      'S2-S1': ['Tu coaching es más fuerte cuando se combina con expectativas precisas. Mantén la retroalimentación específica y evita convertir todo en una conversación larga.', 'Usa dirección para trabajo nuevo o riesgoso y redúcela cuando crezca la competencia.'],
      'S2-S3': ['Es una mezcla potente de desarrollo: explicas el trabajo y luego invitas propiedad. Revisa si las personas necesitan instrucción o confianza.', 'Cuida no sobreapoyar cuando una decisión clara ayudaría más al equipo.'],
      'S2-S4': ['Puedes desarrollar a las personas hacia autonomía. Haz visible la transición nombrando qué dejarás de aprobar y qué ahora les pertenece.', 'Evita quedarte en modo coaching cuando la persona ya está lista para liderar de forma independiente.'],
      'S3-S1': ['Tu instinto de apoyo se fortalece con tu capacidad de aportar claridad cuando la confianza no basta.', 'Usa guía directa cuando los estándares no están claros y devuelve autonomía cuando el camino esté estable.'],
      'S3-S2': ['Estás bien posicionado para equipos que necesitan compromiso y aprendizaje. Equilibra ánimo con coaching práctico.', 'Cuando las conversaciones se repiten, agrega criterios de decisión y próximos pasos.'],
      'S3-S4': ['Tu apoyo puede convertirse en plataforma para delegar. Aclara qué decisiones ahora pertenecen al equipo y mantente disponible sin controlar.', 'Usa puntos breves de revisión para prevenir desvíos sin quitar autonomía.'],
      'S4-S1': ['Valoras la autonomía, pero puedes volverte directivo cuando los resultados se desvían. Explicita expectativas antes de dar un paso atrás.', 'No esperes demasiado para agregar coaching si la capacidad o el compromiso son irregulares.'],
      'S4-S2': ['Delegas bien y puedes acompañar cuando hay crecimiento pendiente. Usa tu coaching secundario para preparar a las personas antes del traspaso completo.', 'Nombra los hitos de aprendizaje que señalan preparación para más autonomía.'],
      'S4-S3': ['Creas confianza y autonomía. Mantén una conexión de apoyo para que la delegación no se sienta como distancia.', 'Haz preguntas periódicas de reflexión para detectar temprano problemas de compromiso o alineamiento.'],
    },
  };

  return copy[language][pair] ?? copy[language][`${dominant}-S2`];
}

export function getResult(answers: Record<number, LeadershipStyle>, language: Language) {
  const scores = calculateScores(answers);
  const rankedStyles = getRankedStyles(scores);
  const topStyle = rankedStyles[0];
  const secondaryStyle = rankedStyles[1];
  return {
    scores,
    topStyle,
    secondaryStyle,
    rankedStyles,
    profile: profiles[topStyle],
    secondaryProfile: profiles[secondaryStyle],
    adaptability: getAdaptability(scores),
    interpretations: getStyleInterpretations(scores, language),
    recommendations: getPairingRecommendations(topStyle, secondaryStyle, language),
    complete: Object.keys(answers).length === questions.length,
  };
}
