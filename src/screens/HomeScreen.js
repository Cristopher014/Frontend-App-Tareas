import * as ImagePicker from "expo-image-picker";
import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import { AuthContext } from "../content/authContent";
import { perfilService, BASE_URL } from "../api/apiService";

const HomeScreen = ({ navigation }) => {
  const { token, logout } = useContext(AuthContext);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) cargarPerfil();
  }, [token]);

  const cargarPerfil = async () => {
    try {
      const data = await perfilService.get(token);
      setUser(data);
    } catch (e) {
      console.log("ERROR PERFIL:", e);
    } finally {
      setLoading(false);
    }
  };

  const subirImagen = async () => {
  try {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 1,
    });

    if (result.canceled) return;

    const image = result.assets[0];

    const formData = new FormData();

    formData.append("imagen", {
      uri: image.uri,
      type: "image/jpeg",
      name: "foto.jpg",
    });

    console.log("SUBIENDO IMAGEN...");

    const res = await fetch(`${BASE_URL}/perfil/`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        // ⚠️ NO pongas Content-Type
      },
      body: formData,
    });

    const data = await res.json();

    console.log("RESPUESTA IMAGEN:", data);

    if (!res.ok) {
      throw new Error("Error al subir imagen");
    }

    // 🔥 refresca perfil
    await cargarPerfil();

  } catch (error) {
    console.log("ERROR SUBIR IMAGEN:", error);
  }
};

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
  }

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
  
  <TouchableOpacity onPress={subirImagen}>
    {user?.foto_url ? (
      <Image source={{ uri: user.foto_url }} style={styles.avatar} />
    ) : (
      <View style={styles.avatarPlaceholder}>
        <Text style={{ fontSize: 30 }}>📷</Text>
      </View>
    )}
  </TouchableOpacity>

  <Text style={styles.email}>{user?.email}</Text>

  <View style={styles.rolBadge}>
    <Text style={styles.rolText}>
      {user?.rol?.toUpperCase()}
    </Text>
  </View>

</View>
  
  <TouchableOpacity
    style={[styles.card, { backgroundColor: "#4CAF50" }]}
    onPress={() => navigation.navigate("Tasks")}
  >
    <Text style={styles.icon}>📋</Text>
    <Text style={[styles.text, { color: "#fff" }]}>Tareas</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[styles.card, { backgroundColor: "#f44336" }]}
    onPress={logout}
  >
    <Text style={styles.icon}>🚪</Text>
    <Text style={[styles.text, { color: "#fff" }]}>Salir</Text>
  </TouchableOpacity>

</View>

  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: "#eaf2ff",
  padding: 20,
},
  header: {
  alignItems: "center",
  marginTop: 20,
  marginBottom: 40,
  backgroundColor: "#4facfe",
  padding: 25,
  borderRadius: 25,
  elevation: 8,
},

avatar: {
  width: 110,
  height: 110,
  borderRadius: 60,
  borderWidth: 4,
  borderColor: "#fff",
  marginBottom: 10,
},

avatarPlaceholder: {
  width: 110,
  height: 110,
  borderRadius: 60,
  backgroundColor: "#ddd",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 10,
},

email: {
  fontSize: 18,
  fontWeight: "bold",
  color: "#fff",
  marginTop: 5,
},

rolBadge: {
  marginTop: 10,
  backgroundColor: "#fff",
  paddingHorizontal: 15,
  paddingVertical: 5,
  borderRadius: 20,
},

rolText: {
  color: "#4facfe",
  fontWeight: "bold",
},
  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
  },
  icon: {
    fontSize: 40,
  },
  text: {
    marginTop: 10,
    fontWeight: "bold",
  },
  card: {
  width: "48%",
  padding: 25,
  borderRadius: 20,
  alignItems: "center",
  elevation: 8,
}
});