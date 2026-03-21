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

    // ✅ correcto
    if (!response.ok) {
      throw new Error(data.error || "Error al iniciar sesión");
    }

    // 🔥 guardar token automáticamente (pro)
    await AsyncStorage.setItem("token", data.token);

    return data;
  } catch (error) {
    throw error;
  }
};

// 📦 API TAREAS PRO
export const taskApiService = {
  
  // 📋 LISTAR
  getAll: async (token) => {
    const res = await fetch(`${BASE_URL}/tareas/`, {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ espacio corregido
      },
    });

    const data = await res.json();
    return data;
  },

  // ➕ CREAR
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

  // ✏️ EDITAR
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

  // ❌ ELIMINAR
  delete: async (token, id) => {
    await fetch(`${BASE_URL}/tareas/${id}/`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};
// 👤 PERFIL API
export const perfilService = {
  get: async (token) => {
    const res = await fetch(`${BASE_URL}/perfil/`, {
      method: "GET",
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