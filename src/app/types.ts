export type SpellList = {
  count: number;
  results: SpellInfo[];
};

export type SpellInfo = {
  index: string;
  name: string;
  level: number;
  url: string;
};
