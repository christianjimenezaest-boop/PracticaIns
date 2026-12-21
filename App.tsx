export default function App() {
  return (
    <View>
      <Text>Agenda</Text>
      <Button title="Actividades"
        onPress={() => Alert.alert('Sumativa')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Insumo hoy')} />
      <Button title="Clases"
        onPress={() => Alert.alert('Historia')} />
    </View>
  );
}