import React, { useState } from 'react';
import Header1 from './HeaderComponent';
import LoggedIn from './LogInComp';
import LoggedOut from './LogOutComp';
import './style.css';

const MainComponent : React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState ('');

    const handleLogin = () => {
      if(username.trim()){setIsLoggedIn(true)}
      else { alert('Please enter a username')}
  };
    const handleLogout = () => {setIsLoggedIn(false)
      setUsername('');
    };
    
  return (
    <div>
    <Header1 isLoggedIn={isLoggedIn} username= {username} />
    
    {isLoggedIn? (<LoggedOut onLogout={handleLogout}/>): (<LoggedIn onLogin = {handleLogin} username ={username} setUsername={setUsername}/> )}
    </div>
  );
};

export default MainComponent;
