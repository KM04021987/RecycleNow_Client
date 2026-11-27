import React, {act} from 'react';
import {Text} from 'react-native';
import renderer from 'react-test-renderer';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import ViewPickupScreen from '../src/screens/ViewPickupScreen';
import {AuthContext} from '../src/navigation/AuthProvider';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest'),
);
jest.mock('react-native-keychain', () => ({
  getGenericPassword: jest.fn(async () => false),
  resetGenericPassword: jest.fn(async () => true),
  setGenericPassword: jest.fn(async () => true),
}));
jest.mock('react-native-safe-area-context', () => {
  const ReactModule = require('react');
  const {View} = require('react-native');
  return {
    SafeAreaProvider: ({children}) =>
      ReactModule.createElement(ReactModule.Fragment, null, children),
    SafeAreaView: ({children, ...props}) =>
      ReactModule.createElement(View, props, children),
  };
});

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useFocusEffect: callback => {
    const ReactModule = require('react');
    ReactModule.useEffect(callback, [callback]);
  },
}));

it('refreshes donor pickup history and renders the latest requests', async () => {
  const pickup = {
    PICKUP_REQUEST_NO: 42,
    PICKUP_STATUS: 'CLAIMED',
    ADD_TS: '2026-11-26T10:15:00',
  };
  const refreshPickupRequests = jest.fn(async () => [pickup]);
  let tree;

  await act(async () => {
    tree = renderer.create(
      <SafeAreaProvider>
        <AuthContext.Provider
          value={{user: {pickupdata: [pickup]}, refreshPickupRequests}}>
          <ViewPickupScreen navigation={{navigate: jest.fn()}} />
        </AuthContext.Provider>
      </SafeAreaProvider>,
    );
  });

  expect(refreshPickupRequests).toHaveBeenCalledTimes(1);
  const visibleText = tree.root
    .findAllByType(Text)
    .map(node => JSON.stringify(node.props.children))
    .join(' ');
  expect(visibleText).toContain('Request #');
  expect(visibleText).toContain('42');
  expect(visibleText).toContain('CLAIMED');

  await act(async () => {
    tree.unmount();
  });
});
