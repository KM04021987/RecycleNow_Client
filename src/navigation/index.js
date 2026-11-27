import React from 'react';
import Routes from './Routes';
import { AuthProvider } from './AuthProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Providers = () => {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Routes />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default Providers;