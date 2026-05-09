import React, { useState } from 'react';
import './ManageStrings.css';

const Greeting: React.FC = () => {
  const [name, setName] = useState<string>('Guest'); // State with type `string`

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  return (
    <div className="string-lab">
      <h4 className="string-result">Current: {name}</h4>
      <input className="string-input" type="text" value={name} onChange={handleChange} placeholder="Enter your name" />
    </div>
  );
};

export default Greeting;
