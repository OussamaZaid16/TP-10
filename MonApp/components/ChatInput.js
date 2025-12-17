import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function ChatInput({ onSend, onTyping }) {
  const [text, setText] = useState('');

  const send = () => {
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={text}
        placeholder="Écrire un message..."
        onChangeText={(t) => {
          setText(t);
          onTyping();
        }}
      />
      <Button title="Envoyer" onPress={send} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    marginRight: 5,
    padding: 8,
    borderRadius: 5,
  },
});
