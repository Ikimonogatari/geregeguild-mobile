import { haversineMeters } from '../src/lib/distance';
it('0 for same point', () => expect(haversineMeters(47, 106, 47, 106)).toBeCloseTo(0, 1));
it('~111km per degree lat', () => {
  const d = haversineMeters(47, 106, 48, 106);
  expect(d).toBeGreaterThan(110_000); expect(d).toBeLessThan(112_000);
});
