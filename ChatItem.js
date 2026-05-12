import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ChatItem({ name, message, time, image }) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />

      <View style={styles.textContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.message}>{message}</Text>
      </View>

      <Text style={styles.time}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
    alignItems: 'center',
  },

  image: {
    width: 55,
    height: 55,
    borderRadius: 50,
  },

  textContainer: {
    flex: 1,
    marginLeft: 15,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  message: {
    color: 'gray',
    marginTop: 5,
  },

  time: {
    color: 'green',
    fontSize: 12,
  },
});