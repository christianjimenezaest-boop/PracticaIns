import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Bienvenido</Text>
      <Button
        title="Oferta academica"
        onPress={() => Alert.alert('oferta')}
      />
      <Button
        title="Horarios"
        onPress={() => Alert.alert('horarios')}
      />
      <Button
        title="Contacto"
        onPress={() => Alert.alert('contactos')}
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
