import AsyncStorage from "@react-native-async-storage/async-storage";

export const BASE_URL = "http://192.168.1.47:8000/api";

// 🔐 LOGIN
export const loginService = async (email, password) => {
  const response = await fetch(`${BASE_URL}/auth/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Error login");
  }

  await AsyncStorage.setItem("token", data.token);

  return data;
};

// 📋 TAREAS
export const taskApiService = {
  getAll: async (token) => {
    const res = await fetch(`${BASE_URL}/tareas/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    console.log("RESPUESTA BACKEND:", data);

    // 🔥 AQUI ESTA LA CLAVE
    return data.datos || [];
  },

  create: async (token, task) => {
    await fetch(`${BASE_URL}/tareas/`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });
  },

  update: async (token, id, task) => {
  // 🔥 eliminar y crear nuevamente
  await fetch(`${BASE_URL}/tareas/${id}/`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  await fetch(`${BASE_URL}/tareas/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });
},
  delete: async (token, id) => {
    await fetch(`${BASE_URL}/tareas/${id}/`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

// 👤 PERFIL
export const perfilService = {
  get: async (token) => {
    const res = await fetch(`${BASE_URL}/perfil/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return await res.json();
  },
};