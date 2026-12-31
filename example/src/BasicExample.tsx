import {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ScrollPicker} from 'react-native-value-picker';

import {MOCK_DATA} from './mockData';

export function BasicExample() {
  const [pickedValue, setPickedValue] = useState(7);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Basic Example</Text>
      <Text>Current Value Picked: {pickedValue}</Text>

      <View style={styles.pickerContainer}>
        <ScrollPicker
          currentValue={pickedValue}
          list={MOCK_DATA}
          onItemPress={setPickedValue}
        />
      </View>

      <Text style={styles.description}>
        We can customize the look by setting the labelColor, separatorColor and
        selectedColor props, and hide the scroll bar
      </Text>

      <View style={styles.pickerContainer}>
        <ScrollPicker
          currentValue={pickedValue}
          list={MOCK_DATA}
          onItemPress={setPickedValue}
          labelColor="blue"
          separatorColor="purple"
          selectedColor="red"
          showsVerticalScrollIndicator={false}
        />
      </View>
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
    marginHorizontal: 24,
  },
  pickerContainer: {
    height: 180,
    width: '100%',
    alignItems: 'center',
    marginVertical: 24,
  },
});
