import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const calls = [
  {
    id: '1',
    name: 'Hassan',
    type: 'Missed Voice Call',
  },
  {
    id: '2',
    name: 'Bilal',
    type: 'Incoming Video Call',
  },
  {
    id: '3',
    name: 'Sara',
    type: 'Outgoing Voice Call',
  },
];

export default function CallsScreen() {
  return (
    <FlatList
      data={calls}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.type}>{item.type}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  type: {
    color: 'gray',
    marginTop: 5,
  },
});