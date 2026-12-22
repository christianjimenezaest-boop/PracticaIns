import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Presiona el botón para recibir un saludo</Text>
      <Button
        title="SALUDAR"
        onPress={() => Alert.alert('¡Hola!', 'Bienvenido a mi aplicación')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121826',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});
