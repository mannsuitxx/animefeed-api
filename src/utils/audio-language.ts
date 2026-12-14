export type AudioType = 'sub' | 'dub' | 'raw';

export function classifyAudioType(groupLabel: string, language?: string): AudioType | null {
  const label = groupLabel.toLowerCase();
  if (label.includes('dub')) {
    if (typeof language !== 'string' || !language.trim()) return 'dub';
    const isEnglish = /^(?:en|eng|english)(?:[-_].*)?$/i.test(language.trim());
    return isEnglish ? 'dub' : null;
  }
  return label.includes('raw') ? 'raw' : 'sub';
}
