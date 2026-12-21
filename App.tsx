export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Bienvenido</Text>
      <Button title="Oferta academica"
        onPress={() => Alert.alert('oferta')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('horarios')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('contactos')} />
    </View>
  );
}