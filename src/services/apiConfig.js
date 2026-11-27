import {Platform} from 'react-native';

const developmentApiUrl = Platform.select({
  android: 'http://10.0.2.2:8080',
  default: 'http://localhost:8080',
});

export const API_BASE_URL = __DEV__
  ? developmentApiUrl
  : 'https://recyclenow-server.onrender.com';
