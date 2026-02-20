import { createContext, useState } from "react";
import { login } from "../api/client.jsx";

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const loggedInUser = async (newUser) => {
    setUser(await login(newUser.email, newUser.password));
    return newUser.email; // or any user info you want to store
  }

  const valuesToShare = {
    user,
    loggedInUser
  };

  return (
    <AuthContext.Provider value={valuesToShare}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthProvider };
export default AuthContext;