import React, { useState, useContext } from "react";
import { TouchableOpacity } from "react-native";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Text,
  ActivityIndicator,
  Alert,
} from "react-native";
import { AuthContext } from "../content/authContent";
import { loginService } from "../api/apiService";

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    if (!email || !password) {
      return Alert.alert("Error", "Completa todos los campos");
    }

    setLoading(true);

    try {
      const data = await loginService(email, password);
      login(data.token);
    } catch (e) {
      Alert.alert("Error", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>

  <View style={styles.card}>
    
    <Text style={styles.title}>Gestor de tareas</Text>
    <Text style={styles.subtitle}>Inicia sesión para continuar</Text>

    <TextInput
      style={styles.input}
      placeholder="Correo"
      placeholderTextColor="#999"
      value={email}
      onChangeText={setEmail}
    />

    <TextInput
      style={styles.input}
      placeholder="Contraseña"
      placeholderTextColor="#999"
      secureTextEntry
      value={password}
      onChangeText={setPassword}
    />

    {loading ? (
      <ActivityIndicator size="large" color="#4facfe" />
    ) : (
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Ingresar</Text>
      </TouchableOpacity>
    )}

  </View>

</View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4facfe",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 25,
    elevation: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
  },

  subtitle: {
    textAlign: "center",
    color: "gray",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#f1f1f1",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#4facfe",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});