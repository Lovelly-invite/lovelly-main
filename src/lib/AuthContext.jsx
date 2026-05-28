// Simplified auth context — no external auth provider.
import { createContext, useContext } from 'react';
export const AuthContext = createContext({});
export const AuthProvider = ({ children }) => <>{children}</>;
export const useAuth = () => useContext(AuthContext);
