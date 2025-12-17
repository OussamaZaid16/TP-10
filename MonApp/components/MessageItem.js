import { View, Text, StyleSheet } from 'react-native';

export default function MessageItem({ message, currentUser }) {
  const isMe = message.user === currentUser;

  return (
    <View style={[
      styles.container,
      isMe ? styles.me : styles.other
    ]}>
      <Text style={styles.user}>{message.user}</Text>
      <Text>{message.text}</Text>
      <Text style={styles.time}>{message.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    margin: 5,
    borderRadius: 8,
    maxWidth: '70%',
  },
  me: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
  },
  other: {
    backgroundColor: '#EEE',
    alignSelf: 'flex-start',
  },
  user: {
    fontWeight: 'bold',
  },
  time: {
    fontSize: 10,
    alignSelf: 'flex-end',
  },
});
