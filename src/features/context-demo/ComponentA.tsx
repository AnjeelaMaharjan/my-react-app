    //useContext() = React Hook that allows you to share values between multiple levels of components without passing props through each level
    import  {useState, createContext} from 'react';
    import ComponentB from './ComponentB';
    
    export const UserContext = createContext(undefined);
    
    function ComponentA(){
    
        const [user, setUser] = useState("UseContext Example");
    
        return(
            <div className="box">
                <h1>ComponentA</h1>
                <h2>{`Hello ${user}`}</h2>
                <UserContext.Provider value={user}>
                    <ComponentB />
                </UserContext.Provider>
            </div>
        );
    }
    export default ComponentA;