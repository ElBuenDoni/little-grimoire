export const levelLabel = (level: number) =>
  level === 0 ? "Cantrip" : `Level ${level}`;

export const truncate = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
