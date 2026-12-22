import React, {
    createContext,
    useContext,
    useState,
} from "react";

type AuthContextType = {
  authenticated: boolean;
  unlock: () => void;
  lock: () => void;
};

const AuthContext = createContext<AuthContextType>({
  authenticated: false,
  unlock: () => {},
  lock: () => {},
});

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authenticated, setAuthenticated] =
    useState(false);

  return (
    <AuthContext.Provider
      value={{
        authenticated,
        unlock: () => setAuthenticated(true),
        lock: () => setAuthenticated(false),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}