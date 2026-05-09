import React from "react";

interface InputFieldProps {
    userInput: string;
    updateInput: (value: string) => void;
    addItem: () => void;
}

const InputField: React.FC<InputFieldProps> = ({ userInput, updateInput, addItem }) => {
    return (
        <div className="input-field">
            <input type="text" value={userInput} onChange={(e) => updateInput(e.target.value)} placeholder="Add item..."/>
            <button onClick={addItem}>Add</button>
        </div>
    );
};

export default InputField;
