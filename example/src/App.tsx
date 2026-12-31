import {useState} from 'react';
import {Button, StyleSheet, View} from 'react-native';

import {BasicExample} from './BasicExample';
import {BottomSheetExample} from './BottomSheetExample';

export default function App() {
  const [screen, setScreen] = useState<'basic' | 'sheet'>('basic');

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        <Button title="Basic" onPress={() => setScreen('basic')} />
        <Button title="Bottom Sheet" onPress={() => setScreen('sheet')} />
      </View>
      {screen === 'basic' ? <BasicExample /> : <BottomSheetExample />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    paddingVertical: 48,
  },
});
