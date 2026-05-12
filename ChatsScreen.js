import React from 'react';
import { FlatList, View } from 'react-native';
import ChatItem from '../components/ChatItem';

const chats = [
  {
    id: '1',
    name: 'Ali',
    message: 'Hello bro',
    time: '2:30 PM',
    image: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: '2',
    name: 'Ahmed',
    message: 'Assignment done?',
    time: '1:00 PM',
    image: 'https://i.pravatar.cc/150?img=2',
  },
  {
    id: '3',
    name: 'Usman',
    message: 'Call me',
    time: 'Yesterday',
    image: 'https://i.pravatar.cc/150?img=3',
  },
];

export default function ChatsScreen() {
  return (
    <View>
      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatItem
            name={item.name}
            message={item.message}
            time={item.time}
            image={item.image}
          />
        )}
      />
    </View>
  );
}