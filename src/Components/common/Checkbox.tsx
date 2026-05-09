import { useState } from 'react';
import Content from '../../features/demos/ContextDemo';
import MyComponent from '../../features/demos/SimpleCounter';
import './Checkbox.css';

export default function MyCheckBox(){
    const [liked, setLiked] = useState(true);
    
    function handleChange(){
        setLiked(!liked);
        
    }
    console.log(liked);
    return (
        <div className="checkbox-container">
            <button className="checkbox-btn" onClick={handleChange}>Toggle Content</button>
            <div className="content-box">
                {liked ? <Content/> : <MyComponent/>}
            </div>
        </div>
    )
}