import React, { JSX, useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
// Assumindo que 'router' vem de alguma biblioteca de navegação (ex: 'expo-router')
// Se você não está usando um 'router', remova a linha abaixo e adapte o botão 'Voltar'
import { router } from 'expo-router'; 

export default function Exercicios() {
  const [inputValue, setInputValue] = useState("");
  const [displayText, setDisplayText] = useState<JSX.Element | null>(null);

  function BoxTextPr() {
    if(inputValue === "") {
     
      return Alert.alert("Por favor, insira um valor válido para o PR.");
    }
    setDisplayText(
      <View style={styles.prBox}> 
        <Text style={styles.prLabel}>Seu PR é:</Text>
        <Text style={styles.prValue}>{inputValue} KG</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Exercícios</Text>
      
     

      <Text style={styles.exerText}>Supino Inclinado com Barra</Text>
      <Image
        style={styles.image}
        source={require("../../../assets/images/supino-inclinado-com-barra-768x448.jpg")}
      />

      
      <TextInput
        style={styles.input}
        placeholder="Insira seu PR aqui"
        value={inputValue}
        onChangeText={setInputValue} 
        keyboardType="numeric" 
      />
      
   
      <TouchableOpacity style={styles.button} onPress={BoxTextPr}>
        <Text style={styles.back}>Salvar PR</Text>
      </TouchableOpacity>

      
      {displayText} 


      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.back}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: 40,
        backgroundColor: '#f0f0f0',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 15,
        backgroundColor: '#007AFF',
        width: '130%',
        textAlign: 'center',
        color: '#fff',
        padding: 10,
        height: 60,
        justifyContent: 'center',
        borderRadius: 8,

    },
    exerText: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    image: {
        width: '100%',
        height: 200,
        resizeMode: 'cover',
        marginBottom: 20,
        borderRadius: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        width: '100%',
        marginBottom: 10,
        borderRadius: 5,
        backgroundColor: '#fff',
        
    },
    button: {
        backgroundColor: '#007AFF', // Cor azul padrão
        padding: 10,
        borderRadius: 5,
        width: '100%',
        alignItems: 'center',
        marginTop: 10,
    },
    back: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    // Estilos para o novo componente de exibição do PR
    prBox: {
        marginTop: 20,
        padding: 15,
        borderWidth: 1,
        borderColor: '#007AFF',
        borderRadius: 8,
        backgroundColor: '#e6f0ff',
        width: '100%',
        alignItems: 'center',
    },
    prLabel: {
        fontSize: 18,
        color: '#333',
        marginBottom: 5,
    },
    prValue: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#007AFF',
    }
});