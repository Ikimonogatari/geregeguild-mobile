import { render } from '@testing-library/react-native';
import { ShareCard } from '../src/components/ShareCard';

jest.mock('expo-haptics', () => ({ selectionAsync: jest.fn() }));

it('renders POI name and karma', () => {
  const r: any = {
    pointsEarned: 100,
    poi: { name: 'Erdene Zuu', imageUrl: '', type: 'temple', id: '1' },
    lore: 'Old monastery on the steppe',
  };
  const { getByText } = render(<ShareCard username="caravan" rank="Traveler" result={r} />);
  expect(getByText('Erdene Zuu')).toBeTruthy();
  expect(getByText('+100 karma')).toBeTruthy();
  expect(getByText('Old monastery on the steppe')).toBeTruthy();
  expect(getByText('Traveler · caravan')).toBeTruthy();
});
