
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import AuthContext from "./AuthContext";
import { getUserById } from "../lib/apiUser";

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const navigate = useNavigate();


  useEffect(() => {
    const restoreUser = async () => {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        setAuthReady(true);
        return;
      }

      try {
        const userData = await getUserById(userId);
        setUser(userData);
      } catch {
        localStorage.removeItem("userId");
        setUser(null);
        navigate("/");
      } finally {
        setAuthReady(true);
      }
    };

    restoreUser();
  }, [navigate]);


  const login = (userData) => {
    setUser(userData);
    setAuthReady(true);
    localStorage.setItem("userId", userData.id);
  };


  const logout = () => {
    setUser(null);
    setAuthReady(true);
    localStorage.removeItem("userId");
    navigate("/");
  };

  const updateCurrentUser = (userData) => {
    setUser(userData);
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoggedIn: Boolean(user), authReady, login, logout, updateCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
