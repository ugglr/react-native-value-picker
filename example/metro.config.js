const path = require('path');
const {getDefaultConfig} = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Pick up changes to the library's own source while the example is running
config.watchFolders.push(path.resolve(__dirname, '../src'));

module.exports = config;
