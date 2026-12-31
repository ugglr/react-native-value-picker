import {fireEvent, render, screen} from '@testing-library/react-native';
import {StyleSheet, type ViewStyle} from 'react-native';

import {type PickerItem, ScrollPicker} from './index';

const numbers = (count: number) =>
  Array.from({length: count}, (_, i) => ({
    value: i + 1,
    label: `Number ${i + 1}`,
  }));

const noop = () => {};

const row = (name: string) => screen.getByRole('button', {name});

const SEPARATOR_HEIGHT = 0.8;
const ITEM_HEIGHT = 39 + SEPARATOR_HEIGHT;

const styleOf = (element: {props: Record<string, unknown>}) =>
  StyleSheet.flatten(element.props.style as ViewStyle) ?? {};

const elementsWithHeight = (height: number) =>
  screen.container.queryAll((element) => styleOf(element).height === height);

test('calls onItemPress with the value of the pressed item', async () => {
  const onItemPress = jest.fn();
  await render(
    <ScrollPicker
      list={[
        {value: 'se', label: 'Sweden'},
        {value: 'tw', label: 'Taiwan'},
      ]}
      onItemPress={onItemPress}
    />,
  );

  await fireEvent.press(row('Taiwan'));

  expect(onItemPress).toHaveBeenCalledTimes(1);
  expect(onItemPress).toHaveBeenCalledWith('tw');
});

test('marks only the picked item, with the default colors', async () => {
  await render(
    <ScrollPicker list={numbers(3)} currentValue={2} onItemPress={noop} />,
  );

  expect(row('Number 1')).not.toBeSelected();
  expect(row('Number 2')).toBeSelected();
  expect(row('Number 3')).not.toBeSelected();
  expect(screen.getByText('Number 1')).toHaveStyle({color: 'black'});
  expect(screen.getByText('Number 2')).toHaveStyle({color: 'blue'});
});

test('uses the custom colors', async () => {
  await render(
    <ScrollPicker
      list={numbers(2)}
      currentValue={2}
      onItemPress={noop}
      labelColor="green"
      selectedColor="red"
    />,
  );

  expect(screen.getByText('Number 1')).toHaveStyle({color: 'green'});
  expect(screen.getByText('Number 2')).toHaveStyle({color: 'red'});
});

test.each([null, ''])(
  'falls back to the default colors for %p',
  async (color) => {
    // JS users can pass these, the types don't allow null
    const colors = {
      labelColor: color,
      selectedColor: color,
      separatorColor: color,
    } as {};
    await render(
      <ScrollPicker
        list={numbers(2)}
        currentValue={2}
        onItemPress={noop}
        {...colors}
      />,
    );

    expect(screen.getByText('Number 1')).toHaveStyle({color: 'black'});
    expect(screen.getByText('Number 2')).toHaveStyle({color: 'blue'});
    expect(elementsWithHeight(SEPARATOR_HEIGHT)[0]).toHaveStyle({
      backgroundColor: '#DEE2EE',
    });
  },
);

test('makes every row equally tall, with a line between the rows only', async () => {
  await render(
    <ScrollPicker
      list={numbers(3)}
      onItemPress={noop}
      separatorColor="purple"
    />,
  );

  expect(styleOf(row('Number 1')).height).toBe(39);
  expect(
    elementsWithHeight(SEPARATOR_HEIGHT).map(
      (separator) => styleOf(separator).backgroundColor,
    ),
  ).toStrictEqual(['purple', 'purple', undefined]);
});

test('renders labels which are not strings as text', async () => {
  const list = [
    {value: 1, label: true},
    {value: 2, label: new Date(0)},
  ] as unknown as PickerItem<number>[];
  await render(<ScrollPicker list={list} onItemPress={noop} />);

  expect(screen.getByText('true')).toBeOnTheScreen();
  expect(screen.getByText(String(new Date(0)))).toBeOnTheScreen();
});

test('moves the selection when currentValue changes, without extraData', async () => {
  const list = numbers(3);
  await render(
    <ScrollPicker list={list} currentValue={1} onItemPress={noop} />,
  );
  await screen.rerender(
    <ScrollPicker list={list} currentValue={3} onItemPress={noop} />,
  );

  expect(row('Number 1')).not.toBeSelected();
  expect(row('Number 3')).toBeSelected();
});

test('keeps the rows mounted when it re-renders', async () => {
  const list = numbers(3);
  await render(
    <ScrollPicker list={list} currentValue={1} onItemPress={noop} />,
  );
  const before = row('Number 2');
  await screen.rerender(
    <ScrollPicker list={list} currentValue={3} onItemPress={noop} />,
  );

  expect(row('Number 2')).toBe(before);
});

test('opens with the picked item in view, two rows down', async () => {
  await render(
    <ScrollPicker
      list={numbers(100)}
      currentValue={50}
      onItemPress={noop}
      initialNumToRender={5}
    />,
  );

  expect(screen.queryByText('Number 47')).toBeNull();
  expect(screen.getByText('Number 48')).toBeOnTheScreen();
  expect(screen.getByText('Number 50')).toBeOnTheScreen();
  // The space FlatList leaves for the 47 rows above has to match their height
  expect(elementsWithHeight(47 * ITEM_HEIGHT)).toHaveLength(1);
});

test.each([
  ['the first item', 1],
  ['the second item', 2],
  ['a value which is not in the list', 999],
  ['null', null],
  ['undefined', undefined],
])('opens at the top when currentValue is %s', async (_, currentValue) => {
  const consoleWarn = jest.spyOn(console, 'warn').mockImplementation(noop);
  await render(
    <ScrollPicker
      list={numbers(100)}
      currentValue={currentValue}
      onItemPress={noop}
      initialNumToRender={5}
    />,
  );

  expect(screen.getByText('Number 1')).toBeOnTheScreen();
  expect(screen.getByText('Number 5')).toBeOnTheScreen();
  expect(screen.queryByText('Number 6')).toBeNull();
  expect(consoleWarn).not.toHaveBeenCalled();
  consoleWarn.mockRestore();
});

test('renders an empty list', async () => {
  await render(<ScrollPicker list={[]} onItemPress={noop} />);

  expect(screen.queryAllByRole('button')).toHaveLength(0);
});

test.each([
  [
    'the same label',
    [
      {value: 1, label: 'Springfield'},
      {value: 2, label: 'Springfield'},
    ],
  ],
  [
    'an id which clashes with the index of another item',
    [
      {id: 1, value: 1, label: 'Springfield'},
      {value: 2, label: 'Springfield'},
    ],
  ],
])('allows items with %s', async (_, list) => {
  const consoleError = jest.spyOn(console, 'error').mockImplementation(noop);
  await render(<ScrollPicker list={list} onItemPress={noop} />);

  expect(screen.getAllByText('Springfield')).toHaveLength(2);
  expect(consoleError).not.toHaveBeenCalled();
  consoleError.mockRestore();
});

test.each([
  [undefined, true],
  [false, false],
])(
  'showsVerticalScrollIndicator={%s} reaches the scroll view as %s',
  async (prop, expected) => {
    await render(
      <ScrollPicker
        list={numbers(3)}
        onItemPress={noop}
        showsVerticalScrollIndicator={prop}
      />,
    );

    const [scrollView] = screen.container.queryAll(
      (element) => element.type === 'RCTScrollView',
    );
    expect(scrollView?.props.showsVerticalScrollIndicator).toBe(expected);
  },
);
