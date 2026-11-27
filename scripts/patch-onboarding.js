const fs = require('fs');
const path = require('path');

const target = path.join(
  __dirname,
  '..',
  'node_modules',
  'react-native-onboarding-swiper',
  'src',
  'index.js',
);

if (!fs.existsSync(target)) {
  return;
}

const source = fs.readFileSync(target, 'utf8');

if (source.includes("import {SafeAreaView} from 'react-native-safe-area-context';")) {
  return;
}

const oldImport = `  StatusBar,
  SafeAreaView,
  View,
} from 'react-native';
`;
const newImport = `  StatusBar,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
`;

if (!source.includes(oldImport)) {
  throw new Error('Unable to patch react-native-onboarding-swiper: import block changed.');
}

fs.writeFileSync(target, source.replace(oldImport, newImport), 'utf8');
