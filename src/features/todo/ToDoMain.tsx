import React, { useState } from "react";
import Top from "./Top";
import InputField from "./InputField";
import TodoList from "./TodoList";
import "./ToDoMain.css";

interface TodoItem {
    id: number;
    value: string;
}

const ToDoMain: React.FC = () => {
    const [userInput, setUserInput] = useState<string>("");
    const [list, setList] = useState<TodoItem[]>([]);
    const [editIndex, setEditIndex] = useState<number | null>(null);
    const [editValue, setEditValue] = useState<string>("");

    const addItem = (): void => {
        if (userInput.trim() !== "") {
            setList((prevList) => [
                ...prevList,
                { id: Math.random(), value: userInput },
            ]);
            setUserInput("");
        }
    };

    const deleteItem = (id: number): void => {
        setList((prevList) => prevList.filter((item) => item.id !== id));
    };

    const startEditItem = (index: number): void => {
        setEditIndex(index);
        setEditValue(list[index].value);
    };

    const saveEditItem = (): void => {
        if (editValue.trim() !== "" && editIndex !== null) {
            setList((prevList) => {
                const updatedList = [...prevList];
                updatedList[editIndex].value = editValue;
                return updatedList;
            });
            setEditIndex(null);
            setEditValue("");
        }
    };

    return (
        <div className="todo-container">
            <h1 className="todo-header"> Tasks & Goals</h1>
            <div className="todo-input-group">
                <input
                    className="todo-input"
                    type="text"
                    placeholder="What needs to be done?"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addItem()}
                />
                <button className="todo-add-btn" onClick={addItem}>Add Task</button>
            </div>

            <ul className="todo-list">
                {list.map((item, index) => (
                    <li key={item.id} className="todo-item">
                        {editIndex === index ? (
                            <>
                                <input
                                    className="todo-edit-input"
                                    type="text"
                                    value={editValue}
                                    onChange={(e) => setEditValue(e.target.value)}
                                />
                                <button className="todo-action-btn save-btn" onClick={saveEditItem}>Save</button>
                            </>
                        ) : (
                            <>
                                <span className="todo-text">{item.value}</span>
                                <div className="todo-actions">
                                    <button className="todo-action-btn edit-btn" onClick={() => startEditItem(index)}>Edit</button>
                                    <button className="todo-action-btn delete-btn" onClick={() => deleteItem(item.id)}>Delete</button>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ToDoMain;
