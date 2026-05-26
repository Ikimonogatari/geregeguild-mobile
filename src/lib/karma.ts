export function levelXpFor(level: number): number {
  if (level < 1) throw new Error('level must be >= 1');
  return Math.round(100 * level ** 1.6);
}

export function levelFor(xp: number): number {
  let total = 0;
  let level = 1;
  while (true) {
    const need = levelXpFor(level);
    if (total + need > xp) return level;
    total += need;
    level += 1;
    if (level > 1000) return level;
  }
}

const RANK_THRESHOLDS: Array<{ rank: string; minLevel: number }> = [
  { rank: 'Khan',     minLevel: 35 },
  { rank: 'Envoy',    minLevel: 20 },
  { rank: 'Merchant', minLevel: 10 },
  { rank: 'Traveler', minLevel: 5  },
  { rank: 'Novice',   minLevel: 1  },
];

export function rankFor(level: number): string {
  return RANK_THRESHOLDS.find(r => level >= r.minLevel)!.rank;
}
