import { useState, useEffect } from 'react';
import './SimpleCounter.css';

function MyComponent() {
  const [count, setCount] = useState(0);

  // Mimics componentDidMount and componentDidUpdate
  useEffect(() => {
    console.log('Component rendered or updated');
    return () => {
      console.log('Component will unmount or clean up');
    };
  }, []); // Dependency array

  return (
    <div className="counter-card">
      <h1 className="counter-value">{count}</h1>
      <div className="counter-btns">
        <button className="btn-counter btn-inc" onClick={() => setCount(count + 1)}>Increase</button>
        <button className="btn-counter btn-dec" onClick={() => setCount(count - 1)}>Decrement</button>
      </div>
    </div>
  );


  
  

  

}
export default MyComponent;