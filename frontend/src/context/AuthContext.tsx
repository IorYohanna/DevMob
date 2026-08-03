import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type User = { id: number; username: string; role: string } | null;

type AuthContextType = {
  user: User;
  setUser: (u: User) => void;
  logout: () => void;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem("user").then((data) => {
      if (data) setUserState(JSON.parse(data));
      setLoading(false);
    });
  }, []);

  const setUser = (u: User) => {
    setUserState(u);
    if (u) AsyncStorage.setItem("user", JSON.stringify(u));
  };

  const logout = () => {
    setUserState(null);
    AsyncStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, setUser, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);