import { StyleSheet, Text, View } from 'react-native';
import {
  KeyboardExtendedInput,
  KeyboardFocusView,
  Pressable,
} from 'react-native-external-keyboard';

export default function HomeScreen() {
  return (
    <View style={{ padding: 48 }}>
      <Text style={{ fontSize: 32 }}>Heading</Text>
      <View style={{ display: 'flex' }}>
        <Text>Field 1</Text>
        <Pressable
          onPress={() => {
            console.log('Do something');
          }}
          style={{ padding: 8, backgroundColor: 'salmon' }}
          focusStyle={styles.focused}
          onFocusChange={focused => console.log('Pressable 1 focused:', focused)}
          orderId="pressable1"
          orderForward="input1"
          orderBackward="input2"
        >
          <Text>Help</Text>
        </Pressable>
      </View>
      <KeyboardFocusView
        canBeFocused={false}
        orderId="input1"
        orderForward="pressable2"
        orderBackward="pressable1"
        focusStyle={styles.focusedRed}
      >
        <KeyboardExtendedInput
          style={{
            width: '100%',
            height: 50,
            borderWidth: 1,
            borderColor: 'black',
            marginVertical: 8,
          }}
          focusStyle={styles.inputFocused}
          onFocusChange={focused => console.log('TextInput 1 focused:', focused)}
        />
      </KeyboardFocusView>

      <View style={{ display: 'flex' }}>
        <Text>Field 2</Text>
        <Pressable
          onPress={() => {
            console.log('Do something');
          }}
          style={{ padding: 8, backgroundColor: 'salmon' }}
          focusStyle={styles.focused}
          onFocusChange={focused => console.log('Pressable 2 focused:', focused)}
          orderId="pressable2"
          orderForward="input2"
          orderBackward="input1"
        >
          <Text>Help2</Text>
        </Pressable>
      </View>
      <KeyboardFocusView
        canBeFocused={false}
        orderId="input2"
        orderForward="pressable1"
        orderBackward="pressable2"
        focusStyle={styles.focusedRed}
      >
        <KeyboardExtendedInput
          style={{
            width: '100%',
            height: 50,
            borderWidth: 1,
            borderColor: 'black',
            marginVertical: 8,
          }}
          focusStyle={styles.inputFocused}
          onFocusChange={focused => console.log('TextInput 2 focused:', focused)}
        />
      </KeyboardFocusView>
    </View>
  );
}

const styles = StyleSheet.create({
  focused: {
    borderWidth: 2,
    borderColor: 'blue',
  },
  focusedRed: {
    borderWidth: 2,
    borderColor: 'red',
  },
  inputFocused: {
    borderWidth: 2,
    borderColor: 'blue',
  },
});
