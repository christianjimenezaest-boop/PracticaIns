import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Agenda</Text>
      <Button
        title="Actividades"
        onPress={() => Alert.alert('Sumativa')}
      />
      <Button
        title="Recordatorios"
        onPress={() => Alert.alert('Insumo hoy')}
      />
      <Button
        title="Clases"
        onPress={() => Alert.alert('Historia')}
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
