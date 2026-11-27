import { useState } from "react";
import { AuthContext } from "./AuthContext";

const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);

  const isAuthenticated = !!user;

  const signUp = ({ name, email, password }) => {
    if (!name || !email || !password) {
      throw new Error("Name, email and password are required");
    }

    const emailExists = users.some((u) => u.email === email);

    if (emailExists)
      throw new Error("An account with this email already exists");

    const newUser = { name, email, password };
    setUsers((prev) => [...prev, newUser]);
    setUser(newUser);
  };

  const signIn = ({ email, password }) => {
    const found = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!found) throw new Error("Invalid email or password");

    setUser(found);
  };

  const signOut = () => {
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated,
    users,
    signUp,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
