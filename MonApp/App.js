import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { useState } from 'react';

import ChatInput from './components/ChatInput';
import MessageItem from './components/MessageItem';

export default function App() {
  const [messages, setMessages] = useState([]);

  const sendMessage = (text) => {
    setMessages([
      ...messages,
      {
        id: Date.now().toString(),
        text,
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >

      {/* 🔵 HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mini Réseau Social</Text>
      </View>

      {/* 📸 POST */}
      <ScrollView style={styles.postContainer}>
        <View style={styles.post}>
          <Text style={styles.postAuthor}>Can 2025</Text>

          <Image
  source={{ uri: "https://fr.al3omk.com/wp-content/uploads/2025/06/lekjaa-528x410.webp" }}
  style={{ width: 300, height: 300 }}
/>

          <Text style={styles.postDescription}>
           Le Maroc se prépare avec détermination et ambition pour la Coupe d’Afrique des Nations 2025. Sous la direction de Faouzi Lekjaa, président de la Fédération Royale Marocaine de Football, le pays a mis en place une stratégie complète et ambitieuse pour maximiser ses chances de succès et viser le sacre continental. Lekjaa a déployé tous les moyens nécessaires, tant sur le plan organisationnel que sportif, pour que le Maroc soit prêt à accueillir cette compétition dans des conditions optimales et pour que les Lions de l’Atlas puissent briller sur le terrain.

Le pays a investi dans la modernisation des infrastructures sportives, en rénovant et en construisant des stades aux normes internationales, équipés pour accueillir des matchs de haute intensité et garantir le confort des supporters. Des programmes de préparation physique et tactique ont été mis en place pour l’équipe nationale, avec un suivi rigoureux et l’implication de coachs et spécialistes de renommée internationale.

Faouzi Lekjaa a également œuvré pour renforcer la logistique autour de la CAN 2025, en veillant à la sécurité, l’accueil des équipes et des supporters, ainsi que la médiatisation de l’événement pour qu’il soit un succès à la fois sportif et populaire. Chaque détail a été pensé pour que le Maroc non seulement accueille la CAN, mais qu’il soit également dans les meilleures conditions pour remporter cette coupe tant convoitée.

En résumé, grâce à la vision et aux efforts soutenus de Faouzi Lekjaa et de la Fédération Royale Marocaine de Football, le Maroc est prêt à montrer sa force, son organisation et sa passion pour le football africain, avec l’objectif clair de conquérir la CAN 2025.
          </Text>
        </View>

        {/* 💬 CHAT */}
        <View style={styles.chatContainer}>
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <MessageItem message={item} />
            )}
          />
        </View>
      </ScrollView>

      {/* ⌨️ INPUT CHAT */}
      <View style={styles.input}>
        <ChatInput onSend={sendMessage} onTyping={() => {}} />
      </View>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },

  header: {
    height: 60,
    backgroundColor: '#1877F2',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  postContainer: {
    flex: 1,
  },

  post: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    padding: 10,
    elevation: 3,
  },

  postAuthor: {
    fontWeight: 'bold',
    marginBottom: 8,
  },

  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },

  postDescription: {
    fontSize: 14,
    color: '#333',
  },

  chatContainer: {
    flex: 1,
    padding: 10,
  },

  input: {
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
});
