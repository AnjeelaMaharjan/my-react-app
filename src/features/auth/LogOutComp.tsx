import React from 'react';
 interface   LogOutProps{
    onLogout : ()=> void;
 }
 const LoggedOut :React.FC <LogOutProps> = ({ onLogout }) => {
    return (
        <div>
            <h2>This is my Logout Component</h2>
            <button onClick={onLogout}>Logout</button>
        </div>
    );
}

export default LoggedOut;