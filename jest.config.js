module.exports = {
  preset: '@react-native/jest-preset',
  roots: ['<rootDir>/src'],
  // The first test compiles React Native, which takes about 15s on a fresh install
  testTimeout: 60000,
};
