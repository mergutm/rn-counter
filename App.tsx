import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FAB from './components/FAB';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <View
      style={styles.container}>
      <Text
        style={styles.textHuge} onPress={() => setCount(count + 1)}>
        {count}
      </Text>

      <View style={styles.buttonContainer}>
        {/* <Pressable
          onPress={() => setCount(count + 1)}
          onLongPress={() => setCount(0)}
        >
          <Text
            style={[styles.floatingButton, styles.plusButton, { backgroundColor: '#0f0' }]}>
            +1
          </Text>
        </Pressable>

        <TouchableOpacity onPress={() => setCount(count - 1)}>
          <Text
            style={[styles.floatingButton, styles.minusButton, { backgroundColor: '#f00' }]}>
            -1
          </Text>
        </TouchableOpacity>
        */}

        <FAB label='+1'
          onPress={() => setCount(count + 1)}
          onLongPress={() => setCount(0)}
        />
        <FAB label='-1'
          onPress={() => setCount(count - 1)}
          onLongPress={() => setCount(0)}
        />

      </View>



      <StatusBar
        style="dark" />
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgb(255, 255, 255)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textHuge: {
    fontSize: 100,
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: '#000',
    padding: 20,
    borderRadius: 30,
  },
  buttonContainer: {
    position: 'absolute',
    left: 20,
    bottom: 20,
    alignItems: 'flex-start',
    backgroundColor: '#ddd',
    padding: 10,
    borderRadius: 10,
  },
  plusButton: {
    marginBottom: 18,
  },
  minusButton: {
    marginBottom: 0,
  },
});
