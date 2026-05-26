jest.mock('expo-haptics', () => ({ selectionAsync: jest.fn() }));

import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../src/components/Button';

it('renders label and fires onPress', () => {
  const onPress = jest.fn();
  const { getByText } = render(<Button label="Claim" onPress={onPress} />);
  fireEvent.press(getByText('Claim'));
  expect(onPress).toHaveBeenCalled();
});

it('disables press when disabled', () => {
  const onPress = jest.fn();
  const { getByText } = render(<Button label="Wait" onPress={onPress} disabled />);
  fireEvent.press(getByText('Wait'));
  expect(onPress).not.toHaveBeenCalled();
});
