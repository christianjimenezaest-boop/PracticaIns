import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenidos a mi app</Text>
      <Text style={styles.subtitulo}>Estoy aprendiendo React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121826',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#38BDF8',
    fontFamily: 'serif',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitulo: {
    fontSize: 18,
    fontStyle: 'italic',
    color: '#E2E8F0',
    fontFamily: 'monospace',
    textAlign: 'center',
  },
});
