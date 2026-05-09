import React from 'react';
interface LogInProps{
    onLogin: () => void;
    username: string;
    setUsername: React.Dispatch<React.SetStateAction<string>>;
} 
 
 const LoggedIn : React.FC <LogInProps> = ({ onLogin, username, setUsername }) => {
    return(
        <div>
            {/* <h2>You are Logged in.</h2> */}
            Username: <input type = "text" placeholder="Enter your username" value ={username} onChange={(e) => setUsername(e.target.value)}/>
            <button onClick={onLogin}>Login</button>
        </div>
    );
}

export default LoggedIn;