import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import PlayersScreen from './src/screens/PlayersScreen';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <StatusBar backgroundColor="#1a1a2e" barStyle="light-content" />
      <PlayersScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    paddingTop: StatusBar.currentHeight,
  },
});
