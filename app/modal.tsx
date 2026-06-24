import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';


export default function ModalScreen() {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  
  return (
    <View style={styles.container}>
      <Text>Cadastrar novo evento</Text>
      <Text>Titulo</Text>
      <TextInput value={titulo} onChangeText={(e) => setTitulo(e)}></TextInput>
      <Text>Descrição</Text>
      <TextInput value={descricao} onChangeText={(e) => setDescricao(e)></TextInput>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
