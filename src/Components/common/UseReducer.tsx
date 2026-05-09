import { useReducer } from "react";
import './UseReducer.css';

function reducer(state: number, action: string) {
  switch (action) {
    case "add":
      return state + 1;
    case "subtract":
      return state - 1;
    default:
      throw new Error("Unexpected action");
  }
};

function MyReducerComponent() {
  const [count, dispatch] = useReducer(reducer, 0);
  return (
    <div className="reducer-container">
      <h2 className="reducer-count">{count}</h2>
      <div className="reducer-btns">
        <button className="btn-reducer btn-add" onClick={() => dispatch("add")}>
          Add
        </button>
        <button className="btn-reducer btn-sub" onClick={() => dispatch("subtract")}>
          Subtract
        </button>
      </div>
    </div>
  );
};

export default MyReducerComponent;