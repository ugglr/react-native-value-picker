import {useState} from 'react';
import {
  type ColorValue,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const ROW_HEIGHT = 39;
const SEPARATOR_HEIGHT = 0.8;
const ITEM_HEIGHT = ROW_HEIGHT + SEPARATOR_HEIGHT;

// How many rows to show above the picked one when the list first opens
const ROWS_ABOVE_PICKED = 2;

export type PickerItem<T> = {
  /** The value passed to `onItemPress` */
  value: T;
  /** The text rendered in the list */
  label: string;
};

export type ScrollPickerProps<T> = {
  /** The items which make up the list. Values should be unique. */
  list: readonly PickerItem<T>[];
  /** The currently picked value. Leave it out when nothing is picked yet. */
  currentValue?: T | null;
  /** Called with the item's value when the user presses it */
  onItemPress: (value: T) => void;
  /** Text color of the items which are not picked */
  labelColor?: ColorValue;
  /** Text color of the picked item */
  selectedColor?: ColorValue;
  /** Color of the lines between the items */
  separatorColor?: ColorValue;
  /** Set to `false` to hide the scroll bar */
  showsVerticalScrollIndicator?: boolean;
  /** How many items to render in the first batch, passed on to FlatList */
  initialNumToRender?: number;
  /** @deprecated Not needed, the picker re-renders when its props change */
  extraData?: unknown;
};

export function ScrollPicker<T>({
  list,
  currentValue,
  onItemPress,
  labelColor,
  selectedColor,
  separatorColor,
  showsVerticalScrollIndicator = true,
  initialNumToRender,
}: ScrollPickerProps<T>) {
  const [maxHeight, setMaxHeight] = useState(0);
  const pickedIndex = list.findIndex((item) => item.value === currentValue);

  // FlatList leaves the rows above initialScrollIndex blank until it scrolls,
  // which never happens when all rows fit. Those lists have to open at the top.
  // Goes by the tallest height so far, so a closing sheet doesn't undo it.
  const allRowsFit = list.length * ITEM_HEIGHT <= maxHeight;

  // || and not default values, so null and '' fall back too
  const labelStyle = {color: labelColor || 'black'};
  const pickedLabelStyle = {color: selectedColor || 'blue'};
  const separatorStyle = {backgroundColor: separatorColor || '#DEE2EE'};

  return (
    <View
      style={styles.container}
      onLayout={(event) => {
        const {height} = event.nativeEvent.layout;
        setMaxHeight((max) => Math.max(max, height));
      }}>
      <FlatList
        // FlatList only reads initialScrollIndex when it mounts
        key={allRowsFit ? 'fits' : 'scrolls'}
        data={list}
        keyExtractor={(_, index) => String(index)}
        initialNumToRender={initialNumToRender}
        initialScrollIndex={
          allRowsFit ? 0 : Math.max(0, pickedIndex - ROWS_ABOVE_PICKED)
        }
        showsVerticalScrollIndicator={showsVerticalScrollIndicator}
        getItemLayout={(_, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        renderItem={({item, index}) => {
          const isPicked = index === pickedIndex;
          const isLast = index === list.length - 1;

          return (
            <>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityState={{selected: isPicked}}
                style={styles.row}
                onPress={() => onItemPress(item.value)}>
                <Text
                  style={[
                    styles.label,
                    isPicked ? pickedLabelStyle : labelStyle,
                  ]}>
                  {String(item.label)}
                </Text>
              </TouchableOpacity>
              {/* The last row keeps an invisible separator. Every row has to be
                  ITEM_HEIGHT tall, otherwise FlatList jumps when it mounts. */}
              <View style={[styles.separator, !isLast && separatorStyle]} />
            </>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: '90%',
    width: '90%',
  },
  row: {
    height: ROW_HEIGHT,
    paddingTop: 6,
    paddingBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 17,
    textAlign: 'center',
  },
  separator: {
    height: SEPARATOR_HEIGHT,
    width: '100%',
  },
});
