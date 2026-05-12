import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function StatusScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://i.pravatar.cc/150?img=5' }}
        style={styles.image}
      />

      <Text style={styles.name}>My Status</Text>

      <Text style={styles.time}>Tap to add status update</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 50,
  },

  name: {
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 15,
  },

  time: {
    marginLeft: 10,
    color: 'gray',
  },
});