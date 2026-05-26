import { levelXpFor, levelFor, rankFor } from '../src/lib/karma';

it('levelXpFor(1) === 100', () => expect(levelXpFor(1)).toBe(100));
it('levelFor(0) === 1', () => expect(levelFor(0)).toBe(1));
it('rankFor maps Khan at L35', () => expect(rankFor(35)).toBe('Khan'));
it('rankFor maps Novice at L1', () => expect(rankFor(1)).toBe('Novice'));
