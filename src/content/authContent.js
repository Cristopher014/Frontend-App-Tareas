import React, { createContext, useState } from "react";
import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);

const login = async (userToken) => {
  setToken(userToken);
  await AsyncStorage.setItem("token", userToken);
};

const logout = async () => {
  setToken(null);
  await AsyncStorage.removeItem("token");
};

  return (
    <AuthContext.Provider value={{ token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

