import React from 'react';
interface HeaderProps {

    isLoggedIn : boolean;
    username : string;
}

 const  Header1 : React.FC<HeaderProps > = ({ isLoggedIn, username }) => {
    return(
        <header>
            <h1>
                {isLoggedIn ? `Welcome Back, ${username}!`: 'Please log in!'}
            </h1>
        </header>
    );
};

export default Header1;