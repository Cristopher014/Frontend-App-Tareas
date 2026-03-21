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
import { perfilService } from "../api/apiService";

const HomeScreen = ({ navigation }) => {
  const { token, logout } = useContext(AuthContext);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarPerfil();
  }, []);

  const cargarPerfil = async () => {
    try {
      const data = await perfilService.get(token);
      setUser(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {user?.foto_url && (
          <Image source={{ uri: user.foto_url }} style={styles.avatar} />
        )}

        <Text style={styles.welcome}>{user?.email}</Text>
        <Text style={styles.sub}>Rol: {user?.rol}</Text>
      </View>

      <View style={styles.menuGrid}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("Tasks")}
        >
          <Text style={styles.cardIcon}>📋</Text>
          <Text style={styles.cardText}>Tareas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={logout}
        >
          <Text style={styles.cardIcon}>🚪</Text>
          <Text style={styles.cardText}>Salir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  header: { alignItems: "center", marginTop: 40 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  welcome: { fontSize: 20, fontWeight: "bold" },
  sub: { color: "gray" },
  menuGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 40,
  },
  card: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
  },
  cardIcon: { fontSize: 30 },
  cardText: { marginTop: 10 },
});