import React, {useContext} from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { AuthContext } from "../content/authContent";
import { useEffect, useState } from "react";
import { perfilService } from "../api/apiService";


const HomeScreen = ({navigation}) => {
  const {logout} = useContext(AuthContext);
  if (loading) {
  return <ActivityIndicator size="large" />;
}

  return (
    <View>
      <View>
        <Text style={StyleSheet.welcome}>
          Hola, {user?.email}
        </Text>
        {user?.foto_url && (
          <Image
    source={{ uri: user.foto_url }}
    style={{ width: 100, height: 100, borderRadius: 50 }}
         />
        )}
        <Text style={StyleSheet.sub}>
          Bienvenido al panel principal
        </Text>
      </View>
      <View style={style.menuGrid}>
        <TouchableOpacity style={style.grid} onPress={() => navigation.navigate('Tasks')}>
            <Text style={styles.cardIcon}>📋</Text>
            <Text style={styles.cardText}>Gestionar Tareas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={logout}>
            <Text style={styles.cardIcon}>🚪</Text>
            <Text style={styles.cardText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f0f2f5', padding: 20},
  header: {marginTop: 60, marginBottom: 30},
  welcome: {fontSize: 28, fontWeight: 'bold', color: '#39A900'},
  sub: {fontSize: 16, color: '#666'},
  menuGrid: {flexDirection: 'row', justifyContent: 'space-between'},
  card: {backgroundColor: '#fff', width: '48%', padding: 20, borderRadius: 15, elevation: 4},
  cardIcon: {fontSize: 40, marginBottom: 10},
  cardText: {fontWeight: 'bold', color: '#333'}
});
export default HomeScreen;


const { token } = useContext(AuthContext);
const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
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

  cargarPerfil();
}, []);