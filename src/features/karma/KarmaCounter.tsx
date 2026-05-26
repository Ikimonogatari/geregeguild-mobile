import { Text } from 'react-native';
import { useEffect, useState } from 'react';

export function KarmaCounter({ from, to }: { from: number; to: number }) {
  const [v, setV] = useState(from);
  useEffect(() => {
    const start = Date.now();
    const dur = 600;
    const id = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / dur);
      setV(Math.round(from + (to - from) * t));
      if (t >= 1) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [from, to]);
  return <Text className="text-gold font-heading text-5xl">+{v - from} karma</Text>;
}
