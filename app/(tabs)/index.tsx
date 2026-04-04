import {
  Pressable,
  KeyboardExtendedInput,
} from 'react-native-external-keyboard';
import { StyleSheet, Text, View } from 'react-native';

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
          onFocusChange={(focused) => console.log('Pressable 1 focused:', focused)}
        >
          <Text>Help</Text>
        </Pressable>
      </View>
      <KeyboardExtendedInput
        style={{
          width: '100%',
          height: 50,
          borderWidth: 1,
          borderColor: 'black',
          marginVertical: 8,
        }}
        focusStyle={styles.inputFocused}
        onFocusChange={(focused) => console.log('TextInput 1 focused:', focused)}
      />

      <View style={{ display: 'flex' }}>
        <Text>Field 2</Text>
        <Pressable
          onPress={() => {
            console.log('Do something');
          }}
          style={{ padding: 8, backgroundColor: 'salmon' }}
          focusStyle={styles.focused}
          onFocusChange={(focused) => console.log('Pressable 2 focused:', focused)}
        >
          <Text>Help2</Text>
        </Pressable>
      </View>
      <KeyboardExtendedInput
        style={{
          width: '100%',
          height: 50,
          borderWidth: 1,
          borderColor: 'black',
          marginVertical: 8,
        }}
        focusStyle={styles.inputFocused}
        onFocusChange={(focused) => console.log('TextInput 2 focused:', focused)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  focused: {
    borderWidth: 2,
    borderColor: 'blue',
  },
  inputFocused: {
    borderWidth: 2,
    borderColor: 'blue',
  },
});
