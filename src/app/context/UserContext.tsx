import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  year: string;
}

interface UserContextType {
  user: UserData | null;
  setUser: (user: UserData | null) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<UserData | null>(() => {
    const stored = localStorage.getItem('uniflow_user');
    return stored ? JSON.parse(stored) : null;
  });

  const setUser = (userData: UserData | null) => {
    setUserState(userData);
    if (userData) {
      localStorage.setItem('uniflow_user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('uniflow_user');
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, setUser, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
