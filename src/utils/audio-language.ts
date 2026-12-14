export type AudioType = 'sub' | 'dub' | 'raw';

export function classifyAudioType(groupLabel: string, language?: string): AudioType | null {
  const label = groupLabel.toLowerCase();
  if (label.includes('dub')) {
    const isEnglish = typeof language === 'string' &&
      /^(?:en|eng|english)(?:[-_].*)?$/i.test(language.trim());
    return isEnglish ? 'dub' : null;
  }
  return label.includes('raw') ? 'raw' : 'sub';
}
