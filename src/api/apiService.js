import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "http://172.20.10.3/api";

// 🔐 LOGIN
export const loginService = async (email, password) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Error al iniciar sesión");
    }

    await AsyncStorage.setItem("token", data.token);

    return data;
  } catch (error) {
    throw error;
  }
};

// 📋 TAREAS
export const taskApiService = {
  getAll: async (token) => {
    const res = await fetch(`${BASE_URL}/tareas/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return await res.json();
  },

  create: async (token, task) => {
    const res = await fetch(`${BASE_URL}/tareas/`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });

    return await res.json();
  },

  update: async (token, id, task) => {
    const res = await fetch(`${BASE_URL}/tareas/${id}/`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });

    return await res.json();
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

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Error al obtener perfil");
    }

    return data;
  },

  delete: async (token) => {
    const res = await fetch(`${BASE_URL}/eliminar/`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return await res.json();
  },
};