import React, { useEffect, useState, useContext } from "react";
import { View, Text, FlatList, Button, TextInput } from "react-native";
import { taskApiService } from "../api/apiService";
import { AuthContext } from "../content/authContent";

const TaskScreen = () => {
  const { token } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => {
    try {
      const data = await taskApiService.getAll(token);
      setTasks(data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (token) loadTasks();
  }, [token]);

  const createTask = async () => {
    if (!title) return;

    await taskApiService.create(token, { titulo: title });
    setTitle("");
    loadTasks();
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Nueva tarea"
        value={title}
        onChangeText={setTitle}
      />
      <Button title="Crear" onPress={createTask} />

      <FlatList
        data={tasks}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>{item.titulo}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default TaskScreen;