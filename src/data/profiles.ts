import type { LeadershipProfile } from '../types/leadership';

export const profiles: Record<string, LeadershipProfile> = {
  S1: {
    key: 'S1',
    title: { en: 'S1 - Directing', es: 'S1 - Dirigir' },
    label: { en: 'Directing', es: 'Dirigir' },
    icon: 'Compass',
    gradient: 'from-indigo-600 to-blue-500',
    accent: '#3157ff',
    shortDescription: {
      en: 'You create clarity fast, define the path, and keep execution disciplined when people need structure.',
      es: 'Creas claridad rápidamente, defines el camino y mantienes la ejecución disciplinada cuando las personas necesitan estructura.',
    },
    description: {
      en: 'Your dominant pattern is task clarity. You tend to be most effective when competence is low, urgency is high, or the cost of mistakes is significant. You reduce uncertainty by defining standards, sequencing work, and making accountability visible.',
      es: 'Tu patrón dominante es la claridad de tarea. Sueles ser más efectivo cuando la competencia es baja, la urgencia es alta o el costo de los errores es significativo. Reduces incertidumbre al definir estándares, secuenciar el trabajo y hacer visible la responsabilidad.',
    },
    strengths: {
      en: ['Creates immediate clarity', 'Stabilizes ambiguous or urgent work', 'Sets measurable expectations', 'Helps inexperienced people build reliable habits'],
      es: ['Crea claridad inmediata', 'Estabiliza trabajo ambiguo o urgente', 'Define expectativas medibles', 'Ayuda a personas con poca experiencia a construir hábitos confiables'],
    },
    risks: {
      en: ['Can feel controlling to experienced contributors', 'May reduce ownership if used too long', 'Can create dependency on leader approval', 'May underuse the ideas of capable people'],
      es: ['Puede sentirse controlador para personas experimentadas', 'Puede reducir la autonomía si se usa demasiado tiempo', 'Puede crear dependencia de la aprobación del líder', 'Puede desaprovechar ideas de personas capaces'],
    },
    situations: {
      en: ['New or inexperienced team members', 'High-risk or compliance-heavy work', 'Crisis response and short deadlines', 'Resetting unclear performance standards'],
      es: ['Personas nuevas o con poca experiencia', 'Trabajo de alto riesgo o cumplimiento estricto', 'Respuesta a crisis y plazos cortos', 'Restablecer estándares de desempeño poco claros'],
    },
  },
  S2: {
    key: 'S2',
    title: { en: 'S2 - Coaching', es: 'S2 - Persuadir/Entrenar' },
    label: { en: 'Coaching', es: 'Entrenar' },
    icon: 'Spark',
    gradient: 'from-violet-600 to-sky-500',
    accent: '#7a5cff',
    shortDescription: {
      en: 'You combine direction with explanation, encouragement, feedback, and active skill-building.',
      es: 'Combinas dirección con explicación, ánimo, retroalimentación y desarrollo activo de habilidades.',
    },
    description: {
      en: 'Your dominant pattern is developmental direction. You keep standards visible while investing in confidence, understanding, and buy-in. This style is especially useful when people are motivated but still building competence or when change requires explanation.',
      es: 'Tu patrón dominante es la dirección orientada al desarrollo. Mantienes estándares visibles mientras inviertes en confianza, comprensión y compromiso. Este estilo es especialmente útil cuando las personas están motivadas pero aún desarrollan competencia, o cuando el cambio requiere explicación.',
    },
    strengths: {
      en: ['Builds capability without losing momentum', 'Explains the why behind decisions', 'Strengthens trust through feedback', 'Turns uncertainty into structured learning'],
      es: ['Desarrolla capacidad sin perder ritmo', 'Explica el porqué de las decisiones', 'Fortalece la confianza mediante retroalimentación', 'Convierte la incertidumbre en aprendizaje estructurado'],
    },
    risks: {
      en: ['Can over-explain when speed matters', 'May feel heavy for autonomous experts', 'Requires sustained leader energy', 'Can blur the line between coaching and rescuing'],
      es: ['Puede explicar de más cuando la velocidad importa', 'Puede sentirse pesado para expertos autónomos', 'Requiere energía sostenida del líder', 'Puede difuminar la línea entre acompañar y rescatar'],
    },
    situations: {
      en: ['Motivated people with uneven competence', 'New responsibilities with moderate risk', 'Strategic shifts that need buy-in', 'Teams learning a shared operating model'],
      es: ['Personas motivadas con competencia irregular', 'Nuevas responsabilidades con riesgo moderado', 'Cambios estratégicos que requieren compromiso', 'Equipos aprendiendo un modelo operativo común'],
    },
  },
  S3: {
    key: 'S3',
    title: { en: 'S3 - Supporting', es: 'S3 - Participar/Apoyar' },
    label: { en: 'Supporting', es: 'Apoyar' },
    icon: 'Orbit',
    gradient: 'from-blue-500 to-cyan-400',
    accent: '#0ea5e9',
    shortDescription: {
      en: 'You unlock ownership by listening, encouraging, involving others, and clearing commitment blockers.',
      es: 'Desbloqueas autonomía al escuchar, animar, involucrar a otros y remover bloqueos de compromiso.',
    },
    description: {
      en: 'Your dominant pattern is relational enablement. You tend to share decisions, surface concerns, and strengthen confidence. This style works well when competence exists but motivation, certainty, or alignment is uneven.',
      es: 'Tu patrón dominante es la habilitación relacional. Tiendes a compartir decisiones, revelar inquietudes y fortalecer la confianza. Este estilo funciona bien cuando existe competencia, pero la motivación, certeza o alineamiento son variables.',
    },
    strengths: {
      en: ['Develops confidence and ownership', 'Creates psychological safety', 'Surfaces hidden concerns early', 'Improves commitment through involvement'],
      es: ['Desarrolla confianza y sentido de propiedad', 'Crea seguridad psicológica', 'Hace visibles inquietudes ocultas temprano', 'Mejora el compromiso mediante participación'],
    },
    risks: {
      en: ['Can under-direct when clarity is needed', 'Consensus may slow decisions', 'Standards can become fuzzy', 'Conflict avoidance can delay useful tension'],
      es: ['Puede faltar dirección cuando se necesita claridad', 'El consenso puede ralentizar decisiones', 'Los estándares pueden volverse difusos', 'Evitar conflicto puede retrasar tensiones útiles'],
    },
    situations: {
      en: ['Capable people with variable confidence', 'Low morale or change fatigue', 'Collaborative problem solving', 'Moments where commitment matters as much as execution'],
      es: ['Personas capaces con confianza variable', 'Baja moral o fatiga de cambio', 'Resolución colaborativa de problemas', 'Momentos donde el compromiso importa tanto como la ejecución'],
    },
  },
  S4: {
    key: 'S4',
    title: { en: 'S4 - Delegating', es: 'S4 - Delegar' },
    label: { en: 'Delegating', es: 'Delegar' },
    icon: 'Launch',
    gradient: 'from-slate-700 to-indigo-500',
    accent: '#475569',
    shortDescription: {
      en: 'You trust capable people with outcomes and give them room to decide how the work gets done.',
      es: 'Confías resultados a personas capaces y les das espacio para decidir cómo se realiza el trabajo.',
    },
    description: {
      en: 'Your dominant pattern is empowered accountability. You are most effective when people have high competence and commitment. You clarify outcomes, agree on review points, and avoid unnecessary interference.',
      es: 'Tu patrón dominante es la responsabilidad empoderada. Eres más efectivo cuando las personas tienen alta competencia y compromiso. Aclaras resultados, acuerdas puntos de revisión y evitas interferencias innecesarias.',
    },
    strengths: {
      en: ['Scales leadership through trust', 'Empowers experts and mature teams', 'Increases speed in stable work', 'Builds autonomy and accountability'],
      es: ['Escala el liderazgo mediante confianza', 'Empodera expertos y equipos maduros', 'Aumenta velocidad en trabajo estable', 'Construye autonomía y responsabilidad'],
    },
    risks: {
      en: ['Can leave developing people unsupported', 'May miss early signs of drift', 'Requires very clear outcome agreements', 'Can be mistaken for absence if communication is too light'],
      es: ['Puede dejar sin apoyo a personas en desarrollo', 'Puede perder señales tempranas de desvío', 'Requiere acuerdos de resultado muy claros', 'Puede confundirse con ausencia si la comunicación es demasiado ligera'],
    },
    situations: {
      en: ['High competence and high commitment', 'Expert-led initiatives', 'Stable operating rhythms', 'Innovation work owned by mature teams'],
      es: ['Alta competencia y alto compromiso', 'Iniciativas lideradas por expertos', 'Ritmos operativos estables', 'Trabajo de innovación asumido por equipos maduros'],
    },
  },
};
