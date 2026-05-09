// NavBar.tsx
import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

const NavBar: React.FC = () => {
  const authContext = useContext(AuthContext);

  // Check if the context is undefined
  if (!authContext) {
    throw new Error('NavBar must be used within an AuthProvider');
  }

  const { isLoggedIn, logout, login } = authContext; // Destructure login from context

  return (
    <nav>
      {isLoggedIn ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </nav>
  );
};

export default NavBar;
