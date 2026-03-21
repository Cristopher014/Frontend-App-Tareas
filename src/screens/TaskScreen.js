import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { taskApiService } from "../api/apiService";
import { AuthContext } from "../content/authContent";

const TaskScreen = () => {
  const { token } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [editingId, setEditingId] = useState(null);

  const loadTasks = async () => {
    try {
      const data = await taskApiService.getAll(token);
      setTasks(data);
    } catch (e) {
      console.log("ERROR TAREAS:", e);
    }
  };

  useEffect(() => {
    if (token) loadTasks();
  }, [token]);

  const saveTask = async () => {
    if (!titulo || !descripcion) {
      return Alert.alert("Error", "Completa todos los campos");
    }

    try {
      if (editingId) {
        await taskApiService.update(token, editingId, {
          titulo,
          descripcion,
        });
        setEditingId(null);
      } else {
        await taskApiService.create(token, {
          titulo,
          descripcion,
        });
      }

      setTitulo("");
      setDescripcion("");
      loadTasks();
    } catch (e) {
      console.log(e);
      Alert.alert("Error", "No se pudo guardar");
    }
  };

  const deleteTask = async (id) => {
    await taskApiService.delete(token, id);
    loadTasks();
  };

  const editTask = (task) => {
    setTitulo(task.titulo);
    setDescripcion(task.descripcion);
    setEditingId(task.id);
  };

  return (
    <View style={styles.container}>

    {/* INPUTS */}
    <TextInput
      placeholder="Título"
      value={titulo}
      onChangeText={setTitulo}
      style={styles.input}
    />

    <TextInput
      placeholder="Descripción"
      value={descripcion}
      onChangeText={setDescripcion}
      style={styles.input}
    />

    {/* BOTÓN */}
    <TouchableOpacity onPress={saveTask} style={styles.button}>
      <Text style={styles.buttonText}>
        {editingId ? "Actualizar" : "Crear tarea"}
      </Text>
    </TouchableOpacity>

    {/* LISTA */}
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>

          <Text style={styles.title}>{item.titulo}</Text>
          <Text style={styles.desc}>{item.descripcion}</Text>

          <View style={styles.actions}>
            <TouchableOpacity onPress={() => editTask(item)}>
              <Text style={styles.edit}>✏️</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.delete}>🗑️</Text>
            </TouchableOpacity>
          </View>

        </View>
      )}
    />
  </View>
);
};
const styles = {
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    padding: 20,
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },

  button: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 4,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
  },

  desc: {
    color: "gray",
    marginTop: 5,
  },

  actions: {
    flexDirection: "row",
    marginTop: 10,
    gap: 20,
  },

  edit: {
    fontSize: 20,
  },

  delete: {
    fontSize: 20,
  },
};

export default TaskScreen;