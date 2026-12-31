import {type ComponentRef, useRef, useState} from 'react';
import {Button, StyleSheet, Text, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {ScrollPicker} from 'react-native-value-picker';

import {MOCK_DATA} from './mockData';

export function BottomSheetExample() {
  const [pickedValue, setPickedValue] = useState(7);
  const sheet = useRef<ComponentRef<typeof RBSheet>>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bottom Sheet Example</Text>
      <Text>Picked Value: {pickedValue}</Text>
      <Text style={styles.description}>
        Notice that the scroll picker automatically scrolls to the picked row
      </Text>

      <Button title="Open Picker" onPress={() => sheet.current?.open()} />

      <RBSheet ref={sheet} height={300}>
        {/* The picker fills 90% of its parent, so wrap it in a View to control
            how it is placed & aligned in the sheet. */}
        <View style={styles.sheetView}>
          <ScrollPicker
            currentValue={pickedValue}
            list={MOCK_DATA}
            onItemPress={setPickedValue}
          />
        </View>
      </RBSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    margin: 24,
  },
  sheetView: {
    width: '100%',
    height: '100%',
    paddingVertical: 16,
    alignItems: 'center',
  },
});
