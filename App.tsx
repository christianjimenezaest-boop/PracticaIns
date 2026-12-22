import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View>
        <Text>MI PERFIL</Text>
        <Text>Nombre: Christian Jiménez</Text>
        <Text>Curso: Segundo E1</Text>
        <Text>Especialidad: Desarrollo de Software</Text>
      </View>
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
