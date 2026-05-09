// import React from "react";

// interface TodoItem {
//     id: number;
//     value: string;
// }

// interface TodoListProps {
//     list: TodoItem[];
//     deleteItem: (id: number) => void;
//     editItem: (index: number) => void;
// }

// const TodoList: React.FC<TodoListProps> = ({ list, deleteItem, editItem }) => {
//     return (
//         <ul className="todo-list">
//             {list.map((item, index) => (
//                 <li key={item.id} className="todo-item">
//                     <span>{item.value}</span>
//                     <div className="actions">
//                         <button onClick={() => editItem(index)}>Edit</button>
//                         <button onClick={() => deleteItem(item.id)}>Delete</button>
//                     </div>
//                 </li>
//             ))}
//         </ul>
//     );
// };

// export default TodoList;

import React from "react";

interface TodoItem {
    id: number;
    value: string;
}

interface TodoListProps {
    list: TodoItem[];
    deleteItem: (id: number) => void;
    startEditItem: (index: number) => void;
    editValue: string;
    setEditValue: (value: string) => void;
    saveEditItem: () => void;
    editIndex: number | null;
}

const TodoList: React.FC<TodoListProps> = ({
    list,
    deleteItem,
    startEditItem,
    editValue,
    setEditValue,
    saveEditItem,
    editIndex,
}) => {
    return (
        <ul className="todo-list">
            {list.map((item, index) => (
                <li key={item.id} className="todo-item">
                    {editIndex === index ? (
                        <>
                            <input
                                type="text"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                            />
                            <button onClick={saveEditItem}>Save</button>
                        </>
                    ) : (
                        <>
                            <span>{item.value}</span>
                            <div className="actions">
                                <button onClick={() => startEditItem(index)}>Edit</button>
                                <button onClick={() => deleteItem(item.id)}>Delete</button>
                            </div>
                        </>
                    )}
                </li>
            ))}
        </ul>
    );
};

export default TodoList;
