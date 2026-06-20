export type LeadershipStyle = 'S1' | 'S2' | 'S3' | 'S4';
export type Language = 'en' | 'es';
export type LocalizedText = Record<Language, string>;

export type QuestionOption = {
  text: LocalizedText;
  value: LeadershipStyle;
};

export type Question = {
  id: number;
  text: LocalizedText;
  options: QuestionOption[];
};

export type Scores = Record<LeadershipStyle, number>;

export type StyleInterpretation = {
  style: LeadershipStyle;
  score: number;
  percent: number;
  range: string;
  summary: string;
};

export type LeadershipProfile = {
  key: LeadershipStyle;
  title: LocalizedText;
  label: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  icon: string;
  gradient: string;
  accent: string;
  strengths: Record<Language, string[]>;
  risks: Record<Language, string[]>;
  situations: Record<Language, string[]>;
};
