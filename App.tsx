import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>EDUAPP</Text>
      <Text>Menú principal</Text>
      <Button
        title="Mis cursos"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')}
      />
      <Button
        title="Tareas"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')}
      />
      <Button
        title="Perfil"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')}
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
