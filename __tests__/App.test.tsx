/**
 * @format
 */

import 'react-native';
import React, {act} from 'react';
import App from '../App';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest'),
);
jest.mock('react-native-keychain', () => ({
  getGenericPassword: jest.fn(async () => false),
  resetGenericPassword: jest.fn(async () => true),
  setGenericPassword: jest.fn(async () => true),
}));

// Note: import explicitly to use the types shipped with jest.
import {it} from '@jest/globals';

// Note: test renderer must be required after react-native.
import renderer, {ReactTestRenderer} from 'react-test-renderer';

it('renders correctly', async () => {
  let tree: ReactTestRenderer | null = null;

  await act(async () => {
    tree = renderer.create(<App />);
  });

  await act(async () => {
    tree?.unmount();
  });
});
