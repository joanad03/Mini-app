import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mini App </Text>

      <TextInput
        placeholder="Meu nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
        placeholderTextColor="#666"
      />

      <View style={styles.buttonContainer}>
        <Button
          title="BOTÃO"
          color="#ADD8E6" 
          onPress={() => setContador(contador + 1)}
        />
      </View>

      <Text style={styles.text}>
        {nome ? `Olá, ${nome}!` : 'Escreve o teu nome'}
      </Text>

      <Text style={styles.text}> {contador} cliques.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6CCFF', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#4B0082', 
  },
  input: {
    borderWidth: 1,
    borderColor: '#4B0082',
    borderRadius: 8,
    width: 220,
    padding: 8,
    margin: 10,
    backgroundColor: '#FFF',
  },
  buttonContainer: {
    width: 150,
    marginVertical: 10,
    borderRadius: 8,
    overflow: 'hidden', 
  },
  text: {
    marginTop: 10,
    fontSize: 16,
    color: '#4B0082',
  },
});
