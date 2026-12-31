# react-native-value-picker
![weekly-downloads-badge](https://img.shields.io/npm/dw/react-native-value-picker)
![monthly-downloads-badge](https://img.shields.io/npm/dm/react-native-value-picker)
![yearly-downloads-badge](https://img.shields.io/npm/dy/react-native-value-picker)
![total-downloads-badge](https://img.shields.io/npm/dt/react-native-value-picker)
![version-badge](https://img.shields.io/npm/v/react-native-value-picker)

Cross-Platform iOS style picker for react native.

Small, Performant, written in TypeScript and with no dependencies

The Native picker on Android is a modal / dropdown design which is vastly different from the native iOS picker. In my current project we wanted a design more similar to the iOS native picker, and thus I created this Scroll Picker as a replacement on Android, but it works equally well on iOS for instance as an alternative to [@react-native-picker/picker](https://github.com/react-native-picker/picker) native iOS picker module.

### Examples

| Basic Example                                | Bottom Sheet Example                                       |
| -------------------------------------------- | ---------------------------------------------------------- |
| ![basic example](./assets/basic_example.gif) | ![Bottom Sheet Example](./assets/bottom_sheet_example.gif) |

You can also [try the example live in Expo Snack][snack], it runs in your browser or on your phone with Expo Go.

### Install into project

```
npm install react-native-value-picker
```

or

```
yarn add react-native-value-picker
```

It's only JavaScript, so there are no pods to install & it works in Expo Go.

Needs React 17 and React Native 0.64 or later.

**import and usage**

```tsx
import {useState} from 'react';
import {View} from 'react-native';
import {ScrollPicker} from 'react-native-value-picker';

const LIST = [
  {value: 'se', label: 'Sweden'},
  {value: 'tw', label: 'Taiwan'},
  {value: 'jp', label: 'Japan'},
];

function CountryPicker() {
  const [country, setCountry] = useState('se');

  return (
    // The picker fills 90% of its parent, so the parent needs a height
    <View style={{height: 180, alignItems: 'center'}}>
      <ScrollPicker
        // The array of objects which makes up the list
        list={LIST}
        // We need to tell the picker the current picked value
        currentValue={country}
        // Callback function to update the picked value
        onItemPress={setCountry}
        // Changes the text color in the list
        labelColor="blue"
        // Changes color of the row separator in the list
        separatorColor="purple"
        // Changes color of the text of the picked item in the list
        selectedColor="red"
      />
    </View>
  );
}
```

**Picker List Data Structure**

the list prop requires an array of Objects according to the below structure.

- value: the API value, can be of any type but should be unique in the list
- label: the text rendered into the picker list.

```ts
const LIST = [
  {value: 1, label: 'Number 1'},
  {value: 2, label: 'Number 2'},
  {value: 15, label: 'Number 15'},
];
```

### ScrollPicker Props

| Prop                           | Required | Description                                                                                                       |
| ------------------------------ | -------- | ----------------------------------------------------------------------------------------------------------------- |
| `list`                         | yes      | The array of objects which makes up the list, see the structure above                                             |
| `onItemPress`                  | yes      | Callback which gets executed with the value of the item when the user presses it                                  |
| `currentValue`                 |          | Tells the picker the current picked value. The list opens with it in view. Leave it out if nothing is picked yet  |
| `labelColor`                   |          | Changes the un-picked text color of the items in the list, `black` by default                                     |
| `selectedColor`                |          | Changes the picked item text color, `blue` by default                                                             |
| `separatorColor`               |          | Changes color of the separator lines between the items in the list, `#DEE2EE` by default                          |
| `showsVerticalScrollIndicator` |          | Set to `false` to hide the scroll bar, `true` by default                                                          |
| `initialNumToRender`           |          | How many items to render in the first batch, passed on to the underlying `FlatList`                               |
| `extraData`                    |          | Deprecated. You don't need it anymore, the picker re-renders by itself                                            |

### TypeScript

The types are included. The type of your values follows through from `list` to `onItemPress`, and if you need the types themselves they are exported too:

```ts
import type {PickerItem, ScrollPickerProps} from 'react-native-value-picker';
```

### Run the example locally

The [example](./example) is an Expo app which uses the source in `src` directly, so changes to the component show up right away. It has the basic example & one with the picker inside of a bottom sheet.

> Note:
> The bottom sheet component is not included in the package. I'm using [react-native-raw-bottom-sheet](https://github.com/nysamnang/react-native-raw-bottom-sheet)

```
git clone https://github.com/ugglr/react-native-value-picker.git
cd react-native-value-picker
npm install
cd example
npm start
```

Then press `i` for iOS, `a` for Android, or scan the QR code with Expo Go on your phone.

### Contributing

Issues and PRs are welcome! Before you open a PR please run:

```
npm run typecheck
npm test
```

[snack]: https://snack.expo.dev/?name=react-native-value-picker&dependencies=react-native-value-picker,react-native-raw-bottom-sheet&files=%7B%22App.tsx%22%3A%7B%22type%22%3A%22CODE%22,%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2Fugglr%2Freact-native-value-picker%2Fmaster%2Fexample%2Fsrc%2FApp.tsx%22%7D,%22BasicExample.tsx%22%3A%7B%22type%22%3A%22CODE%22,%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2Fugglr%2Freact-native-value-picker%2Fmaster%2Fexample%2Fsrc%2FBasicExample.tsx%22%7D,%22BottomSheetExample.tsx%22%3A%7B%22type%22%3A%22CODE%22,%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2Fugglr%2Freact-native-value-picker%2Fmaster%2Fexample%2Fsrc%2FBottomSheetExample.tsx%22%7D,%22mockData.ts%22%3A%7B%22type%22%3A%22CODE%22,%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2Fugglr%2Freact-native-value-picker%2Fmaster%2Fexample%2Fsrc%2FmockData.ts%22%7D%7D
