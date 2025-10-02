import React, { JSX, useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
// Assumindo que 'router' vem de alguma biblioteca de navegação (ex: 'expo-router')
// Se você não está usando um 'router', remova a linha abaixo e adapte o botão 'Voltar'
import { router } from "expo-router";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 40,
    backgroundColor: "#f0f0f0",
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
  image: {
    width: "55%",
    height: 200,
    resizeMode: "cover",
    marginBottom: 20,
    borderRadius: 100,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    width: "70%",
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#007AFF", // Cor azul padrão
    padding: 10,
    borderRadius: 5,
    width: "70%",
    alignItems: "center",
    marginTop: 10,
  },
  back: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  // Estilos para o novo componente de exibição do PR
  prBox: {
    marginTop: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: "#007AFF",
    borderRadius: 8,
    backgroundColor: "#e6f0ff",
    width: "100%",
    alignItems: "center",
  },
  prLabel: {
    fontSize: 18,
    color: "#333",
    marginBottom: 5,
  },
  prValue: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#007AFF",
  },
});

export default function User() {
    const [inputValue, setInputValue] = useState("");
    const [inputValue2, setInputValue2] = useState("");
    const [inputValue3, setInputValue3] = useState("");
    

    const [isDisabled, setIsDisabled] = useState(false); 
  
    const handleSubmit = () => {
      setIsDisabled(true); 
    };
    const handleEdit = () => {
        setIsDisabled(false);
      };
    
  

return (
    <View style={styles.container}>
        <Text style={styles.title}>Perfil do Usuário</Text>
        {/* Imagem do Exercício */}
        <Image
            style={styles.image}
            source={require("../../../assets/images/user.png")}
        />
        <TextInput
            value={inputValue}
            onChangeText={setInputValue}
            style={styles.input}
            placeholder="Insira seu Username"
            editable={!isDisabled}
        />
        <TextInput
            value={inputValue2}
            onChangeText={setInputValue2}
            style={styles.input}
            placeholder="Insira seu Nome Completo"
            editable={!isDisabled}
        />
        <TextInput
            value={inputValue3}
            onChangeText={setInputValue3}
            style={styles.input}
            placeholder="Insira seu Email"
            editable={!isDisabled}
        />
        <TouchableOpacity  style={styles.button} onPress={handleSubmit}>
            <Text style={styles.back}>Enviar dados</Text>
        </TouchableOpacity>
        <TouchableOpacity  style={styles.button} onPress={handleEdit}>
            <Text style={styles.back}>Editar dados</Text>
        </TouchableOpacity>
    </View>
)
}
