import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Stack, useRouter, router, Slot } from "expo-router";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 40,
    justifyContent: "center",
    backgroundColor: "#222222",
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 0,
    height: 200,
    color: "#fff",
  },
  button: {
    marginTop: 0,
    padding: 10,
    backgroundColor: "#007AFF",
    borderRadius: 5,
    width: 200,
    textAlign: "center",
    marginLeft: "auto",
    marginRight: "auto",
  },
  textButton: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
  },
});

export default function Index() {
  function goToNewPage() {
    router.navigate("/(tabs)");
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ReGymSter</Text>
      <TouchableOpacity style={styles.button} onPress={goToNewPage}>
        <Text style={styles.textButton}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}
