import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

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
        >
          <Text>Help</Text>
        </Pressable>
      </View>
      <TextInput
        style={{
          width: '100%',
          height: 50,
          borderWidth: 1,
          borderColor: 'black',
          marginVertical: 8,
        }}
      />

      <View style={{ display: 'flex' }}>
        <Text>Field 2</Text>
        <Pressable
          onPress={() => {
            console.log('Do something');
          }}
          style={{ padding: 8, backgroundColor: 'salmon' }}
        >
          <Text>Help2</Text>
        </Pressable>
      </View>
      <TextInput
        style={{
          width: '100%',
          height: 50,
          borderWidth: 1,
          borderColor: 'black',
          marginVertical: 8,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
